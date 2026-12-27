import { Link } from "spacepress/app";
import { home_url, is_user_logged_in, wp_login_url } from "spacepress/server/wp";
import { Chat } from "../components/Chat";
import "./site.css";

export const metadata = { title: "Order support" };

export default function Page() {
  return (
    <main>
      <header>
        <Link href="/">
          <svg width="35" height="35" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10 18 2l15 8v16l-15 8-15-8zM3 10l15 8 15-8M18 18v16M11 6l15 8v6" />
          </svg>
          Order support
        </Link>
      </header>
      {is_user_logged_in() ? <Chat /> : <p><a href={wp_login_url(home_url("/"))}>Sign in</a> to ask about an order.</p>}
    </main>
  );
}
