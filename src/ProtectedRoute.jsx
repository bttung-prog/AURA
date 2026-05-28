import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";

export default function ProtectedRoute({ allowedRoles }) {
  const { user, token, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // If not authenticated, redirect to sign-in
  if (!token || !user) {
    return <Navigate to="/sign-in" replace />;
  }

  // If roles are specified, check if user's role is included
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Optional: Redirect to their specific dashboard or an unauthorized page
    const dashboardRoute = `/${user.role}`;
    return <Navigate to={dashboardRoute} replace />;
  }

  // If all checks pass, render the child routes
  return <Outlet />;
}
