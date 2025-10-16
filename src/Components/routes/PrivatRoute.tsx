import type { JSX } from "react";
import { Navigate } from "react-router-dom";
import type { Role } from "../../types/auth";

interface PrivateRouteProps {
  children: JSX.Element;
  allowedRoles?: Role[];
}

export function PrivateRoute({ children, allowedRoles }: PrivateRouteProps) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role") as Role | null;

  const isLoggedIn = !!token;
  const hasRole = !allowedRoles || (userRole && allowedRoles.includes(userRole));

  if (!isLoggedIn || !hasRole) {
    return <Navigate to="/enterlogin" replace />;
  }

  return children;
}
