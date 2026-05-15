import Box from "@mui/material/Box";
import SignInForm from "../../features/SignInForm/SignInForm";

export default function SignIn() {
  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
      <SignInForm />
    </Box>
  );
}
