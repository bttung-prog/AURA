import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import ProtectedRoute from "./ProtectedRoute";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import User from "./pages/User";
import Doctor from "./pages/Doctor";
import Clinic from "./pages/Clinic";
import Admin from "./pages/Admin";
import ForgotPassword from "./pages/ForgotPassword";

export default function App() {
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

  const isAuthenticated = token && user;

  return (
    <Routes>
      <Route
        path="/sign-up"
        element={
          isAuthenticated ? (
            <Navigate to={`/${user.role}`} replace />
          ) : (
            <SignUp />
          )
        }
      />
      <Route
        path="/sign-in"
        element={
          isAuthenticated ? (
            <Navigate to={`/${user.role}`} replace />
          ) : (
            <SignIn />
          )
        }
      />
      <Route
        path="/forgot-password"
        element={
          isAuthenticated ? (
            <Navigate to={`/${user.role}`} replace />
          ) : (
            <ForgotPassword />
          )
        }
      />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route path="/user/*" element={<User />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
        <Route path="/doctor/*" element={<Doctor />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={["clinic"]} />}>
        <Route path="/clinic/*" element={<Clinic />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin/*" element={<Admin />} />
      </Route>

      <Route
        path="/"
        element={
          <Navigate
            to={isAuthenticated ? `/${user.role}` : "/sign-in"}
            replace
          />
        }
      />
    </Routes>
  );
}
