import {
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useNavigate } from "react-router";
import logo from "@/assests/ojahub-logo.png";

export default function VerifyAdmin() {
  const navigate = useNavigate();
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [trust, setTrust] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setCode((prev) => prev.map((d, i) => (i === index ? digit : d)));
    if (digit) inputs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index])
      inputs.current[index - 1]?.focus();
  };

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const digits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!digits) return;
    setCode(Array.from({ length: 6 }, (_, i) => digits[i] ?? ""));
    inputs.current[Math.min(digits.length, 5)]?.focus();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TEMPORARY: send code.join('') and trust to your API later
    navigate("/");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-white px-4 text-gray-900">
      <img src={logo} alt="OjaHub" className="h-7" />

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-gray-200 p-6"
      >
        <button
          type="button"
          onClick={() => navigate("/login")}
          aria-label="Back to sign in"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-200"
        >
          ‹
        </button>

        <div>
          <h1 className="text-2xl font-bold">Enter your code</h1>
          <p className="text-sm text-gray-500">
            Open your authenticator app and type the 6-digit code for OjaHub
            Admin.
          </p>
        </div>

        <div className="flex gap-2" onPaste={handlePaste}>
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1}`}
              autoFocus={i === 0}
              className={`h-12 w-full min-w-0 rounded-xl border text-center text-lg font-bold outline-none focus:border-primary-base focus:ring-2 focus:ring-[#2E8B57]/20 ${
                digit ? "border-gray-400 bg-green-50" : "border-gray-400"
              }`}
            />
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-gray-600">
          <input
            type="checkbox"
            checked={trust}
            onChange={(e) => setTrust(e.target.checked)}
          />
          Trust this computer for 30 days
        </label>

        <button
          type="submit"
          disabled={code.some((d) => !d)}
          className="w-full cursor-pointer rounded-full bg-primary-base py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          Verify and Sign in
        </button>

        <button
          type="button"
          className="w-full cursor-pointer text-xs font-semibold text-[#2E7D52]"
        >
          Send a code by SMS instead
        </button>
      </form>
    </main>
  );
}
