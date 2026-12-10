import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { admin, checking, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (checking) return <div className="screen-loader">Checking admin session…</div>;
  if (admin) return <Navigate to="/dashboard/admin/overview" replace />;

  const submit = async (event) => {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      await login({ email, password });
      navigate("/dashboard/admin/overview", { replace: true });
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };

  return <div className="login-screen">
    <div className="login-image"><div className="login-image-overlay"><span className="brand-mark">B</span><span className="eyebrow light-eyebrow">BISTRO DELIGHT</span><h2>Great hospitality<br/><em>starts behind the scenes.</em></h2><p>Your restaurant, thoughtfully managed.</p></div></div>
    <div className="login-panel"><a className="back-home" href="/">← Back to website</a><div className="login-form-wrap">
      <div className="login-icon"><ShieldCheck/></div><span className="section-kicker">ADMINISTRATOR ACCESS</span><h1>Welcome back.</h1><p>Sign in to manage your restaurant.</p>
      <form onSubmit={submit}>
        <label>Email address</label><div className="field-icon"><Mail/><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@yourrestaurant.com" autoComplete="username" required/></div>
        <label>Password</label><div className="field-icon"><LockKeyhole/><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required/></div>
        {error && <div className="form-error">{error}</div>}
        <button className="button button-dark login-submit" disabled={busy}>{busy ? "Signing in…" : "Sign in to dashboard"} <ArrowRight size={17}/></button>
      </form><div className="secure-note"><LockKeyhole size={14}/> Secure administrator session</div>
    </div></div>
  </div>;
}
