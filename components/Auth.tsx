import GoogleLoginButton from "./GoogleLoginButton";
import LoginForm from "./auth/LoginForm";

export default function LoginPage() {
  return (
    <>
      <div className="space-y-4 max-w-md mx-auto mt-12">
        <LoginForm />

        <GoogleLoginButton />
      </div>
    </>
  );
}
