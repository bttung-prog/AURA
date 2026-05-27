import Box from "@mui/material/Box";
import ForgotPasswordForm from "../features/ForgotPasswordForm/ForgotPasswordForm";
import AuthLayout from "../constant/AuthLayout/AuthLayout";

export default function ForgotPassword() {
  return (
    <Box sx={{ ...AuthLayout }}>
      <ForgotPasswordForm />
    </Box>
  );
}
