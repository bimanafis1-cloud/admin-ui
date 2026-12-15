import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CounterContextProvider } from "./context/counterContext.jsx";
import { ThemeContextProvider } from "./context/themeContext.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterContextProvider>
      <ThemeContextProvider>
        <App />
      </ThemeContextProvider>
    </CounterContextProvider>
  </StrictMode>,
);
