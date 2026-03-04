import { useRoutes } from "react-router-dom";
import { getSolidRoutes } from "@solidxai/core-ui";

export function AppRoutes() {
  const routes = getSolidRoutes();

  return useRoutes(routes);
}
