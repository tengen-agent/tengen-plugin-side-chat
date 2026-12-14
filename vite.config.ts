import tailwindcss from "@tailwindcss/vite";
import { tengenPluginFederation } from "@tengen-agent/plugin-vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		tailwindcss(),
		tengenPluginFederation({
			name: "side_chat",
			entry: "./src/index.tsx",
			// Host design-system primitives (@tengen-agent/ui) come from the app singleton.
			hostUi: true,
			// Host-built components (@tengen-agent/theme-ui/plugin-ui), e.g. the chat Markdown renderer.
			hostThemeUi: true,
		}),
	],
	oxc: { jsx: { runtime: "automatic", importSource: "react" } },
	test: { environment: "jsdom" },
});
