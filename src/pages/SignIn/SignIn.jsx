import Box from "@mui/material/Box";
import SignInForm from "../../features/SignInForm/SignInForm";
import AuthLayout from "../../constant/AuthLayout/AuthLayout";

export default function SignIn() {
  return (
    <Box sx={{ ...AuthLayout }}>
      <SignInForm />
    </Box>
  );
}
