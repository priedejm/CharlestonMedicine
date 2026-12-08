import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

const router = getRouter();

// Warm the other public pages while the browser is idle so tab switches are instant.
const warmRoutes = () => {
  const paths = [
    "/concierge-medicine",
    "/physical-health",
    "/behavioral-health",
    "/womens-health",
    "/iv-drip-services",
    "/access-plan",
    "/team",
    "/new-patients",
    "/contact",
  ];
  paths.forEach((to) => void router.preloadRoute({ to } as never).catch(() => {}));
};
const idle = (window as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
window.addEventListener("load", () => (idle ? idle(warmRoutes) : setTimeout(warmRoutes, 1500)));

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
