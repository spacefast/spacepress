import { defineConfig } from "spacepress";

export default defineConfig({
  name: "agent-support",
  dir: ".",
  plugins: {
    "agents-api": {
      version: "0.64.0",
      pluginData: {
        resource: "url",
        url: "https://github.com/Automattic/agents-api/releases/download/v0.64.0/agents-api.zip",
      },
      sha256: "3bc6ecbd6d2deb8292584328bdad6faaebb8c45c7ba940db0c5b4e6e0b75600d",
    },
  },
});
