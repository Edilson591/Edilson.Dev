import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/globals.css";
import { TranslationProvider } from "./context/Transalation/TranslationProvider";

// WebMCP is optional and is only available in supported browsers.
const modelContext = (navigator as Navigator & {
  modelContext?: {
    registerTool: (tool: {
      name: string;
      description: string;
      inputSchema: { type: "object"; properties: Record<string, never> };
      execute: () => Promise<{ content: { type: "text"; text: string }[] }>;
    }) => void;
  };
}).modelContext;

const tool = {
  name: "consultar_portfolio",
  description: "Consulta informações públicas e links do portfólio de Edilson Luciano.",
  inputSchema: { type: "object" as const, properties: {} },
  execute: async () => ({
    content: [{ type: "text" as const, text: "Edilson Luciano é desenvolvedor Full-Stack. Portfólio: https://devedilson.com.br/; projetos: https://devedilson.com.br/#projects; contato: edilson591@gmail.com." }],
  }),
};

const toolManager = (window as Window & {
  toolManager?: {
    registerTool: (registration: {
      name: string;
      execute: typeof tool.execute;
      naturalLanguageProperties: { description: string; inputSchema: typeof tool.inputSchema; outputSchema: object };
    }) => Promise<void>;
  };
}).toolManager;

if (toolManager) {
  void toolManager.registerTool({
    name: tool.name,
    execute: tool.execute,
    naturalLanguageProperties: {
      description: tool.description,
      inputSchema: tool.inputSchema,
      outputSchema: { type: "object", properties: { content: { type: "array" } } },
    },
  }).catch((error: unknown) => console.error("Não foi possível registrar a ferramenta WebMCP:", error));
} else if (typeof modelContext?.registerTool === "function") {
  modelContext.registerTool(tool);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TranslationProvider>
      <App />
    </TranslationProvider>
  </React.StrictMode>,
);
