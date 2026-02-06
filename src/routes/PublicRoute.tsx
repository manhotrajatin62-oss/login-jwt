import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }: any) => {
  const token = localStorage.getItem("token");

  return token ? <Navigate to="/" replace /> : children;
};

export default PublicRoute;
