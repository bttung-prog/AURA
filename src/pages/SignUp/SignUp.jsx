import Box from "@mui/material/Box";
import SignUpForm from "../../features/SignUpForm/SignUpForm";
import AuthLayout from "../../constant/AuthLayout/AuthLayout";

export default function SignUp() {
  return (
    <Box sx={{ ...AuthLayout }}>
      <SignUpForm />
    </Box>
  );
}
