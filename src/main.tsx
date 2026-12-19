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

modelContext?.registerTool({
  name: "consultar_portfolio",
  description: "Consulta informações públicas e links do portfólio de Edilson Luciano.",
  inputSchema: { type: "object", properties: {} },
  execute: async () => ({
    content: [{ type: "text", text: "Edilson Luciano é desenvolvedor Full-Stack. Portfólio: https://devedilson.com.br/; projetos: https://devedilson.com.br/#projects; contato: edilson591@gmail.com." }],
  }),
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TranslationProvider>
      <App />
    </TranslationProvider>
  </React.StrictMode>,
);
