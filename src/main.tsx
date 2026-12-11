import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerI18n, setCurrentI18n } from "@infragistics/igniteui-react-grids";
import { ResourceStringsJA } from "igniteui-i18n-resources/ja";
import { App } from "./App.tsx";
import "@infragistics/igniteui-react-grids/grids/themes/light/bootstrap.css";

registerI18n(ResourceStringsJA, "ja");
setCurrentI18n("ja");

declare module "react" {
  interface CSSProperties {
    "--ig-size"?: "var(--ig-size-small)" | "var(--ig-size-medium)" | "var(--ig-size-large)";
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
