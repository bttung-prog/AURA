import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import User from "./pages/User";
import Doctor from "./pages/Doctor";
import Clinic from "./pages/Clinic";

export default function App() {
  return (
    <Routes>
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/user/*" element={<User />} />
      <Route path="/doctor/*" element={<Doctor />} />
      <Route path="/clinic/*" element={<Clinic />} />
      <Route path="/" element={<Navigate to="/sign-in" replace />} />
    </Routes>
  );
}
