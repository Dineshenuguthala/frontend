import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthCallback() {
  const { loginWithToken } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      loginWithToken(token);
      window.location.replace("/");
    }
  }, [loginWithToken]);

  return <p>Signing you inâ€¦</p>;
}