// Only the app's own addresses answer (tests/app_router.rs `wordpress_urls_leave_the_app_its_addresses`).
import { defineConfig } from "spacepress";

export default defineConfig({ name: "own", trailingSlash: false, wordpressUrls: false });
