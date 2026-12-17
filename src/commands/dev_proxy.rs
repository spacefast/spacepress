//! HTTP listener for local dev sessions. The launcher owns the lifetime pipe and supplies fixed
//! loopback origins. Only the Vite namespace bypasses WordPress in a standalone project. A host
//! with its own routing rules supplies middleware instead, including for WebSocket upgrades.
use http_body_util::{BodyExt, Full, combinators::UnsyncBoxBody};
use hyper::body::{Bytes, Incoming};
use hyper::header::{CONNECTION, HOST, HeaderMap, HeaderValue, ORIGIN, UPGRADE};
use hyper::http::uri::Authority;
use hyper::service::service_fn;
use hyper::{Method, Request, Response, StatusCode};
use hyper_util::rt::{TokioIo, TokioTimer};
use std::convert::Infallible;
use std::io::{self, Read, Write};
use std::net::{IpAddr, SocketAddr, ToSocketAddrs};
use std::process::ExitCode;
use std::sync::Arc;
use std::time::Duration;
use tokio::net::{TcpListener, TcpStream};

type Body = UnsyncBoxBody<Bytes, hyper::Error>;

struct Upstream {
    addresses: Vec<SocketAddr>,
    host: HeaderValue,
}

fn loopback(host: &str) -> bool {
    host.eq_ignore_ascii_case("localhost") || host == "[::1]" || host.parse::<IpAddr>().is_ok_and(|ip| ip.is_loopback())
}

impl Upstream {
    fn parse(origin: &str) -> Result<Self, String> {
        let invalid = "dev upstream must be a loopback HTTP origin";
        let url = url::Url::parse(origin).map_err(|_| invalid)?;
        let host = url.host_str().ok_or(invalid)?;
        if url.scheme() != "http"
            || !loopback(host)
            || !url.username().is_empty()
            || url.password().is_some()
            || url.path() != "/"
            || url.query().is_some()
            || url.fragment().is_some()
        {
            return Err(invalid.into());
        }
        let port = url.port_or_known_default().filter(|n| *n != 0).ok_or(invalid)?;
        let addresses: Vec<_> = (host.trim_matches(['[', ']']), port)
            .to_socket_addrs()
            .map_err(|e| e.to_string())?
            .filter(|addr| addr.ip().is_loopback())
            .collect();
        if addresses.is_empty() {
            return Err(invalid.into());
        }
        Ok(Self {
            addresses,
            host: HeaderValue::from_str(&format!("{host}:{port}")).map_err(|_| invalid)?,
        })
    }
}

struct Routes {
    studio: Upstream,
    frontend: Option<Upstream>,
    middleware: Option<Upstream>,
    announced: Option<String>,
}

fn error(status: StatusCode, message: &'static str) -> Response<Body> {
    let mut res = Response::new(
        Full::new(Bytes::from_static(message.as_bytes()))
            .map_err(|never| match never {})
            .boxed_unsync(),
    );
    *res.status_mut() = status;
    res.headers_mut()
        .insert("cache-control", HeaderValue::from_static("no-store"));
    res
}

// Hyper decodes the incoming framing and chooses framing again for the outgoing message.
// A socket upgrade needs the Connection pair on both legs.
fn end_to_end(headers: &mut HeaderMap, upgrade: bool) {
    let nominated: Vec<_> = headers
        .get_all(CONNECTION)
        .iter()
        .filter_map(|v| v.to_str().ok())
        .flat_map(|v| v.split(','))
        .filter_map(|field| field.trim().parse::<hyper::header::HeaderName>().ok())
        .collect();
    for field in nominated {
        if field != HOST && field != "content-length" && field != UPGRADE {
            headers.remove(field);
        }
    }
    for field in [
        "connection",
        "keep-alive",
        "proxy-connection",
        "proxy-authenticate",
        "proxy-authorization",
        "transfer-encoding",
        "te",
        "trailer",
    ] {
        headers.remove(field);
    }
    if upgrade {
        headers.insert(CONNECTION, HeaderValue::from_static("upgrade"));
    } else {
        headers.remove(UPGRADE);
    }
}

impl Routes {
    async fn dispatch(&self, mut req: Request<Incoming>) -> Response<Body> {
        let uri = req.uri();
        if req.method() == Method::CONNECT
            || uri.authority().is_some()
            || !uri.path().starts_with('/')
            || uri.path().starts_with("//")
            || uri.path().contains('\\')
        {
            return error(StatusCode::BAD_REQUEST, "Expected a local request path.");
        }
        let headers = req.headers();
        let host = headers.get(HOST).and_then(|v| v.to_str().ok()).unwrap_or_default();
        let announced = self.announced.as_deref();
        let known_host = host.parse::<Authority>().is_ok_and(|authority| {
            !host.contains('@')
                && (loopback(authority.host())
                    || announced
                        .and_then(|s| s.split_once("://"))
                        .is_some_and(|(_, name)| name.eq_ignore_ascii_case(host)))
        });
        if !known_host || headers.get_all(HOST).iter().count() != 1 {
            return error(StatusCode::FORBIDDEN, "Unknown development host.");
        }
        // Never let a client nominate security or framing fields (for example
        // Origin, Authorization or Content-Length) for removal in transit.
        let mut upgrading = false;
        for value in headers.get_all(CONNECTION) {
            for field in value.to_str().unwrap_or_default().split(',') {
                match field.trim().to_ascii_lowercase().as_str() {
                    "upgrade" => upgrading = true,
                    "keep-alive" | "close" | "te" => {}
                    _ => return error(StatusCode::BAD_REQUEST, "Invalid Connection field."),
                }
            }
        }
        let websocket = headers.contains_key(UPGRADE);
        if websocket
            && (!upgrading
                || headers.get_all(UPGRADE).iter().count() != 1
                || headers.get_all(ORIGIN).iter().count() > 1
                || req.method() != Method::GET
                || !headers[UPGRADE].as_bytes().eq_ignore_ascii_case(b"websocket")
                || headers.get(ORIGIN).is_some_and(|origin| {
                    origin != format!("http://{host}").as_str()
                        && Some(origin.as_bytes()) != announced.map(str::as_bytes)
                }))
        {
            return error(StatusCode::FORBIDDEN, "Expected a same-origin WebSocket.");
        }
        if self.middleware.is_none() && uri.path().starts_with("/.sp/") {
            return error(StatusCode::FORBIDDEN, "Private development state.");
        }
        let upstream = if let Some(handler) = &self.middleware {
            handler
        } else if let Some(vite) = &self.frontend
            && uri.path().starts_with("/__sp_vite/")
        {
            vite
        } else {
            &self.studio
        };
        if self.middleware.is_none() {
            req.headers_mut().insert(HOST, upstream.host.clone());
        }
        end_to_end(req.headers_mut(), websocket);
        match tokio::time::timeout(Duration::from_secs(300), forward(upstream, req, websocket)).await {
            Ok(Ok(response)) => response,
            Ok(Err(_)) => error(StatusCode::BAD_GATEWAY, "Local dev upstream unavailable."),
            Err(_) => error(StatusCode::GATEWAY_TIMEOUT, "Local dev upstream timed out."),
        }
    }
}

async fn forward(
    upstream: &Upstream,
    mut req: Request<Incoming>,
    websocket: bool,
) -> Result<Response<Body>, Box<dyn std::error::Error + Send + Sync>> {
    let stream = TcpStream::connect(&upstream.addresses[..]).await?;
    let (mut client, connection) = hyper::client::conn::http1::handshake(TokioIo::new(stream)).await?;
    tokio::spawn(connection.with_upgrades());
    let downstream = websocket.then(|| hyper::upgrade::on(&mut req));
    let mut response = client.send_request(req).await?;
    let switching = response.status() == StatusCode::SWITCHING_PROTOCOLS;
    if switching {
        let Some(downstream) = downstream else {
            return Ok(error(StatusCode::BAD_GATEWAY, "Unexpected upgrade."));
        };
        let upstream = hyper::upgrade::on(&mut response);
        tokio::spawn(async move {
            if let Ok((browser, server)) = tokio::try_join!(downstream, upstream) {
                let _ = tokio::io::copy_bidirectional(&mut TokioIo::new(browser), &mut TokioIo::new(server)).await;
            }
        });
    }
    end_to_end(response.headers_mut(), switching);
    Ok(response.map(BodyExt::boxed_unsync))
}

async fn serve(routes: Arc<Routes>, addr: SocketAddr) -> Result<(), String> {
    let listener = TcpListener::bind(addr)
        .await
        .map_err(|e| format!("Cannot listen on {addr}: {e}"))?;
    let port = listener.local_addr().map_err(|e| e.to_string())?.port();
    println!("{{\"port\":{port}}}");
    io::stdout().flush().map_err(|e| e.to_string())?;
    // Use an OS thread for blocking stdin. A Tokio stdin read could hold runtime shutdown open.
    let (done, mut shutdown) = tokio::sync::oneshot::channel();
    std::thread::spawn(move || {
        let _ = io::stdin().read(&mut [0u8]);
        let _ = done.send(());
    });
    loop {
        let (stream, _) = tokio::select! {
            _ = &mut shutdown => return Ok(()),
            next = listener.accept() => next.map_err(|e| e.to_string())?,
        };
        let routes = Arc::clone(&routes);
        tokio::spawn(async move {
            let handler = service_fn(move |request| {
                let routes = Arc::clone(&routes);
                async move { Ok::<_, Infallible>(routes.dispatch(request).await) }
            });
            let _ = hyper::server::conn::http1::Builder::new()
                .timer(TokioTimer::new())
                .header_read_timeout(Duration::from_secs(30))
                .serve_connection(TokioIo::new(stream), handler)
                .with_upgrades()
                .await;
        });
    }
}

fn start(args: &[String]) -> Result<(), String> {
    let mut host = "127.0.0.1";
    let mut port = 0;
    let (mut studio, mut frontend, mut middleware, mut announced) = (None, None, None, None);
    let mut args = args.iter();
    while let Some(key) = args.next() {
        let value = args.next().ok_or_else(|| format!("{key} needs a value"))?;
        match key.as_str() {
            "--host" if loopback(value) => host = value,
            "--port" => port = value.parse().map_err(|_| "invalid port")?,
            "--studio" => studio = Some(Upstream::parse(value)?),
            "--frontend" => frontend = Some(Upstream::parse(value)?),
            "--middleware" => middleware = Some(Upstream::parse(value)?),
            "--url" => announced = Some(value.clone()),
            _ => return Err(format!("invalid dev-proxy option or value: {key}")),
        }
    }
    let bind = if host.eq_ignore_ascii_case("localhost") {
        "127.0.0.1"
    } else {
        host.trim_matches(['[', ']'])
    };
    let addr = SocketAddr::new(bind.parse::<IpAddr>().map_err(|e| e.to_string())?, port);
    let routes = Routes {
        studio: studio.ok_or("--studio is required")?,
        frontend,
        middleware,
        announced,
    };
    let rt = tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .map_err(|e| e.to_string())?;
    rt.block_on(serve(Arc::new(routes), addr))
}

pub(crate) fn run(args: &[String]) -> ExitCode {
    if let Err(error) = start(args) {
        eprintln!("spacepress dev-proxy: {error}");
        return ExitCode::FAILURE;
    }
    ExitCode::SUCCESS
}
