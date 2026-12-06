const path = require("node:path");
const { defineConfig } = require("vite");

module.exports = defineConfig(async () => {
  const { default: react } = await import("@vitejs/plugin-react");

  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
