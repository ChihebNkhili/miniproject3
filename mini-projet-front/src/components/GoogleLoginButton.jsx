import { useState, useCallback } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const GoogleLoginButton = () => {
  const { setAuth, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = useCallback(
    async (credentialResponse) => {
      const idToken = credentialResponse?.credential;
      if (!idToken) return;

      setLoading(true);

      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/google`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken }),
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Google login failed");

        setAuth({ token: data.token, user: data.user });
        navigate("/dashboard");
      } catch (err) {
        console.error(err);
        alert(err.message);
      } finally {
        setLoading(false);
      }
    },
    [navigate, setAuth]
  );

  const handleGoogleError = useCallback(() => {
    alert("Google login failed");
  }, []);

  return (
    <div>
      {loading ? (
        <button disabled>Loading...</button>
      ) : (
        <GoogleLogin onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
      )}
    </div>
  );
};

export default GoogleLoginButton;
