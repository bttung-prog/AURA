import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import User from "./pages/User";
import Doctor from "./pages/Doctor";
import Clinic from "./pages/Clinic";
import Admin from "./pages/Admin";
import ForgotPassword from "./pages/ForgotPassword";

export default function App() {
  return (
    <Routes>
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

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

      <Route path="/" element={<Navigate to="/sign-in" replace />} />
    </Routes>
  );
}
