import { useState, type FormEvent } from "react";
import { Link, Outlet, useNavigate } from "react-router";
import logo from "@/assests/ojahub-logo.png";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate("/overview");
  };

  const inputClass =
    "w-full rounded-xl border border-gray-400 px-3 py-2.5 text-sm outline-none focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20";

  return (
    <div>
      <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-white px-4 text-gray-900">
        <img src={logo} alt="OjaHub" className="h-7" />

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm space-y-4 rounded-2xl border border-gray-200 p-6"
        >
          <div>
            <h1 className="text-2xl font-bold">Sign in</h1>
            <p className="text-sm text-gray-500">
              Use your OjaHub staff account.
            </p>
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-xs font-semibold">
              Work email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tolu@ojahub.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <label htmlFor="password">Password</label>
              <Link to="/forgot-password" className="text-[#2E7D52]">
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="supersecret"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full cursor-pointer rounded-full bg-[#2E8B57] py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {saving ? "Signing in..." : "Continue"}
          </button>
        </form>
      </main>
      <Outlet />
    </div>
  );
}
