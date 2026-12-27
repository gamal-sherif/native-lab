import { createRoot } from "react-dom/client";
import { App } from "./App";
import { initPwa } from "../pwa";

createRoot(document.getElementById("root")!).render(<App />);
void initPwa();
