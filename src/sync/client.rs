//! The site side of sync: the facade's schema (`GET /wp-json/spacepress/v1`) and `/sync/*` over HTTP (design §5.3), blocking.

use serde_json::{Value, json};
use std::time::Duration;

#[derive(Clone)]
pub enum Credential {
    /// A WordPress application password, `user:password`.
    AppPassword(String),
    /// An OIDC access token from the identity plugin.
    Bearer(String),
}

impl Credential {
    /// The `Authorization` header value.
    pub fn header(&self) -> String {
        match self {
            Credential::Bearer(t) => format!("Bearer {t}"),
            Credential::AppPassword(p) => format!("Basic {}", crate::assets::base64_encode(p.as_bytes())),
        }
    }
}

pub struct Client {
    agent: ureq::Agent,
    base: String,
    auth: String,
}

/// A failed call: HTTP status (0 when the site was unreachable) and the problem document.
#[derive(Debug)]
pub struct Problem {
    pub status: u16,
    pub body: Value,
}

impl Problem {
    pub fn code(&self) -> &str {
        self.body["code"].as_str().unwrap_or("")
    }

    /// The credential was refused (401) or lacks access (403): exit 4.
    pub fn is_auth(&self) -> bool {
        matches!(self.status, 401 | 403)
    }

    pub fn message(&self) -> String {
        match self.body["detail"].as_str() {
            Some(detail) => format!("{} ({})", detail, self.code()),
            None => format!("HTTP {}", self.status),
        }
    }
}

/// The facade's path below the site's URL (spec §3a).
pub const API: &str = "/wp-json/spacepress/v1";

impl Client {
    /// `site` is the site's URL (scheme, host and an optional path prefix); the facade's prefix
    /// `/wp-json/spacepress/v1` (spec §3a) is appended to its path unless the path already ends in it. A query or fragment is refused: the
    /// endpoint paths are appended to the URL's path, so neither has a place to go.
    pub fn new(site: &str, credential: Credential) -> Result<Client, String> {
        let url = url::Url::parse(site).map_err(|e| format!("--site: {e}"))?;
        if !matches!(url.scheme(), "http" | "https") || !url.username().is_empty() {
            return Err("--site must be an http(s) URL without credentials".into());
        }
        if url.query().is_some() || url.fragment().is_some() {
            return Err("--site must be the site's URL without a query or fragment (https://example.test or https://example.test/blog)".into());
        }
        let auth = credential.header();
        let agent = agent(60);
        let mut url = url;
        let path = url.path().trim_end_matches('/').to_string();
        if !path.ends_with(API) {
            url.set_path(&format!("{path}{API}"));
        } else {
            url.set_path(&path);
        }
        let base = url.as_str().trim_end_matches('/').to_string();
        Ok(Client { agent, base, auth })
    }

    /// WordPress sites without pretty permalinks route REST through a query parameter.
    /// The discovered root selects the URL form only, never the credential's destination.
    pub fn with_rest_root(mut self, rest: &str) -> Self {
        if rest.ends_with("/?rest_route=")
            && let Some(site) = self.base.strip_suffix(API)
        {
            self.base = format!("{site}/?rest_route=/spacepress/v1");
        }
        self
    }

    fn url(&self, path: &str) -> String {
        if self.base.contains('?') {
            format!("{}{}", self.base, path.replacen('?', "&", 1))
        } else {
            format!("{}{path}", self.base)
        }
    }

    pub fn get(&self, path: &str) -> Result<Value, Problem> {
        self.call("GET", path, None)
    }

    pub fn post(&self, path: &str, body: &Value) -> Result<Value, Problem> {
        self.call("POST", path, Some(body))
    }

    fn call(&self, method: &str, path: &str, body: Option<&Value>) -> Result<Value, Problem> {
        let url = self.url(path);
        let response = match body {
            None => self.agent.get(&url).header("Authorization", &self.auth).call(),
            Some(body) => self
                .agent
                .post(&url)
                .header("Authorization", &self.auth)
                .header("Content-Type", "application/json")
                .send(body.to_string()),
        };
        let mut response = response.map_err(|e| Problem {
            status: 0,
            body: json!({"detail": format!("{method} {url}: {e}"), "code": "unreachable"}),
        })?;
        let status = response.status().as_u16();
        let invalid = |why: String| Problem {
            status,
            body: json!({"detail": format!("{method} {url} answered {status} {why}"), "code": "invalid_response"}),
        };
        let text = response
            .body_mut()
            .read_to_string()
            .map_err(|e| invalid(format!("with an unreadable body: {e}")))?;
        let parsed: Value = serde_json::from_str(&text).map_err(|_| invalid("without JSON".into()))?;
        if status >= 300 {
            return Err(Problem { status, body: parsed });
        }
        // A success is always `{ data }`; anything else is not a SpacePress site and must not read as "empty".
        match parsed {
            Value::Object(mut envelope) if envelope.contains_key("data") => {
                Ok(envelope.shift_remove("data").expect("checked"))
            }
            _ => Err(invalid("without a data envelope".into())),
        }
    }
}

/// An agent for credentialed calls: a `seconds` budget per call, every status answered as a
/// response, and no redirects, so a credential never follows one to another host.
pub(crate) fn agent(seconds: u64) -> ureq::Agent {
    ureq::Agent::config_builder()
        .timeout_global(Some(Duration::from_secs(seconds)))
        .http_status_as_error(false)
        .max_redirects(0)
        .build()
        .into()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn base(site: &str) -> Result<String, String> {
        Client::new(site, Credential::Bearer("t".into())).map(|c| c.base)
    }

    #[test]
    fn the_facade_prefix_joins_the_sites_path_and_is_never_doubled() {
        assert_eq!(base("https://x.test").unwrap(), "https://x.test/wp-json/spacepress/v1");
        assert_eq!(
            base("https://x.test/blog/").unwrap(),
            "https://x.test/blog/wp-json/spacepress/v1"
        );
        assert_eq!(
            base("https://x.test/blog/wp-json/spacepress/v1/").unwrap(),
            "https://x.test/blog/wp-json/spacepress/v1"
        );
    }

    #[test]
    fn plain_permalinks_preserve_the_site_and_the_sync_cursor() {
        let client = Client::new("https://x.test/blog", Credential::Bearer("t".into()))
            .unwrap()
            .with_rest_root("https://x.test/blog/?rest_route=");
        assert_eq!(client.url(""), "https://x.test/blog/?rest_route=/spacepress/v1");
        assert_eq!(
            client.url("/sync/pages/export?after=50"),
            "https://x.test/blog/?rest_route=/spacepress/v1/sync/pages/export&after=50"
        );
    }

    #[test]
    fn a_site_with_a_query_fragment_or_credentials_is_refused() {
        for site in [
            "https://x.test/#section",
            "https://x.test/?q=1",
            "https://user@x.test",
            "ftp://x.test",
        ] {
            assert!(base(site).is_err(), "{site} was accepted");
        }
    }
}
