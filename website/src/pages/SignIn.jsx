import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Logo from "../components/ui/Logo";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Alert from "../components/ui/Alert";
import Img from "../components/ui/Img";
import { Input, PasswordInput, Checkbox } from "../components/ui/Field";
import { brandTransition } from "../motion/tokens";
import { IMG } from "../data/images";

/*
  Combined auth — sign in / sign up toggle, OTP verify step, forgot-password.
  Every form state designed: default / focus / error / loading / success.
  45+ friendly: visible labels above fields, ≥16px text, ≥44px targets, visible focus.
  Front-end only — no real auth. Any 6-digit code "verifies".
*/

const reassurance = [
  { icon: "shield", text: "We never sell your information." },
  { icon: "heart", text: "No spam — only what you ask for." },
  { icon: "lock", text: "You're always in control of your account." },
];

function OtpInput({ value, onChange, error }) {
  const refs = useRef([]);
  const digits = value.padEnd(6, " ").slice(0, 6).split("");

  const setDigit = (i, d) => {
    const clean = d.replace(/\D/g, "").slice(-1);
    const next = value.split("");
    next[i] = clean;
    const joined = next.join("").slice(0, 6);
    onChange(joined);
    if (clean && i < 5) refs.current[i + 1]?.focus();
  };

  const onKey = (i, e) => {
    if (e.key === "Backspace" && !value[i] && i > 0) refs.current[i - 1]?.focus();
  };

  return (
    <div>
      <span id="otp-label" className="text-small font-700 text-bark-700">
        Enter the 6-digit code
      </span>
      <div className="mt-2 flex gap-2 sm:gap-3" role="group" aria-labelledby="otp-label">
        {Array.from({ length: 6 }).map((_, i) => (
          <input
            key={i}
            ref={(el) => (refs.current[i] = el)}
            inputMode="numeric"
            maxLength={1}
            aria-label={`Digit ${i + 1}`}
            value={digits[i].trim()}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => onKey(i, e)}
            className={[
              "h-14 w-full min-w-0 rounded-md border bg-surface text-center text-h3 font-700 text-ink",
              "transition-colors duration-brand ease-brand focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgb(var(--c-primary)/0.22)]",
              error ? "border-error" : "border-line",
            ].join(" ")}
          />
        ))}
      </div>
      {error && (
        <p className="mt-2 flex items-center gap-1.5 text-small font-600 text-error">
          <Icon name="alert" size={15} /> {error}
        </p>
      )}
    </div>
  );
}

export default function SignIn() {
  const reduce = useReducedMotion();
  const [params] = useSearchParams();
  // signin | signup | otp | forgot | forgot-sent | done — ?mode=signup lands on Create account
  const [mode, setMode] = useState(params.get("mode") === "signup" ? "signup" : "signin");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  const submitAuth = (e) => {
    e.preventDefault();
    const er = {};
    if (mode === "signup" && !form.name.trim()) er.name = "What should we call you?";
    if (!form.email.trim()) er.email = "We'll need your email.";
    else if (!emailOk) er.email = "That email looks incomplete — mind checking it?";
    if (!form.password) er.password = "Please add a password.";
    else if (mode === "signup" && form.password.length < 8) er.password = "Use at least 8 characters to keep it safe.";
    setErrors(er);
    if (Object.keys(er).length) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMode("otp"); // both flows verify by email code
    }, 1300);
  };

  const verify = (e) => {
    e.preventDefault();
    if (otp.replace(/\D/g, "").length < 6) {
      setErrors({ otp: "Please enter all six digits from your email." });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMode("done");
    }, 1200);
  };

  const sendReset = (e) => {
    e.preventDefault();
    if (!emailOk) {
      setErrors({ email: "Enter the email on your account and we'll send a reset link." });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMode("forgot-sent");
    }, 1200);
  };

  return (
    <section className="bg-surface-alt/50">
      <div className="container-ywyw grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1fr_1fr] lg:py-24">
        {/* Left: warm welcome (hidden on small screens to keep the form front-and-centre) */}
        <div className="hidden flex-col gap-8 lg:flex">
          <Logo />
          <div className="flex flex-col gap-4">
            <h1 className="text-h1 font-500">Welcome back to a calmer way to plan.</h1>
            <p className="measure text-lead text-muted">
              Sign in to pick up where you left off — your saved webinars, your sessions, and your plan, all in
              one calm place.
            </p>
          </div>
          <Img {...IMG.morningHome} caption="a calm place to plan" className="aspect-[16/10] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
          <ul className="flex flex-col gap-3">
            {reassurance.map((r) => (
              <li key={r.text} className="flex items-center gap-3 text-body text-bark-700">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary/15 text-secondary">
                  <Icon name={r.icon} size={18} />
                </span>
                {r.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: the auth card */}
        <div className="mx-auto w-full max-w-md">
          <div className="rounded-lg border border-line bg-surface p-6 shadow-md md:p-8">
            <div className="mb-6 flex justify-center lg:hidden">
              <Logo withWordmark={false} />
            </div>

            <AnimatePresence mode="wait">
              {/* SIGN IN / SIGN UP */}
              {(mode === "signin" || mode === "signup") && (
                <motion.div
                  key="auth"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={brandTransition}
                >
                  {/* Toggle */}
                  <div className="mb-6 grid grid-cols-2 gap-1 rounded-pill border border-line bg-surface-alt/70 p-1">
                    {["signin", "signup"].map((m) => (
                      <button
                        key={m}
                        onClick={() => {
                          setMode(m);
                          setErrors({});
                        }}
                        aria-pressed={mode === m}
                        className={[
                          "min-h-11 rounded-pill px-4 py-2 text-button font-700 transition-colors duration-brand ease-brand cursor-pointer",
                          mode === m ? "bg-primary text-primary-ink shadow-soft" : "text-bark-700 hover:text-primary",
                        ].join(" ")}
                      >
                        {m === "signin" ? "Sign in" : "Create account"}
                      </button>
                    ))}
                  </div>

                  <h2 className="font-display text-h2 font-500">
                    {mode === "signin" ? "Sign in" : "Create your account"}
                  </h2>
                  <p className="mt-2 text-body text-bark-600">
                    {mode === "signin"
                      ? "Good to see you again."
                      : "It takes a minute, and there's no commitment to anything."}
                  </p>

                  <form onSubmit={submitAuth} noValidate className="mt-6 flex flex-col gap-5">
                    {mode === "signup" && (
                      <Input
                        label="Your name"
                        icon="user"
                        placeholder="First and last name"
                        value={form.name}
                        onChange={set("name")}
                        error={errors.name}
                        autoComplete="name"
                      />
                    )}
                    <Input
                      label="Email"
                      type="email"
                      icon="mail"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                      error={errors.email}
                      success={!errors.email && emailOk ? "Looks good" : undefined}
                      autoComplete="email"
                    />
                    <PasswordInput
                      label="Password"
                      placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
                      value={form.password}
                      onChange={set("password")}
                      error={errors.password}
                      hint={mode === "signup" && !errors.password ? "8+ characters keeps your account safe." : undefined}
                      autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    />

                    {mode === "signin" && (
                      <div className="flex items-center justify-between">
                        <Checkbox label="Keep me signed in" />
                        <button
                          type="button"
                          onClick={() => {
                            setMode("forgot");
                            setErrors({});
                          }}
                          className="min-h-11 text-button font-700 text-primary hover:text-primary-hover"
                        >
                          Forgot password?
                        </button>
                      </div>
                    )}

                    {mode === "signup" && (
                      <Checkbox label="I understand YWYW is an educational service, not a law firm, and does not give legal advice." />
                    )}

                    <Button type="submit" size="lg" fullWidth icon="arrowRight" loading={loading} disabled={loading}>
                      {loading ? "One moment…" : mode === "signin" ? "Sign in" : "Create account"}
                    </Button>
                  </form>

                  <p className="mt-6 text-center text-small text-bark-600">
                    {mode === "signin" ? "New to YWYW? " : "Already have an account? "}
                    <button
                      onClick={() => {
                        setMode(mode === "signin" ? "signup" : "signin");
                        setErrors({});
                      }}
                      className="font-700 text-primary hover:text-primary-hover"
                    >
                      {mode === "signin" ? "Create an account" : "Sign in"}
                    </button>
                  </p>
                </motion.div>
              )}

              {/* OTP VERIFY */}
              {mode === "otp" && (
                <motion.div
                  key="otp"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={brandTransition}
                >
                  <button
                    onClick={() => setMode("signin")}
                    className="mb-4 inline-flex min-h-11 items-center gap-1.5 text-button font-700 text-bark-600 hover:text-ink"
                  >
                    <Icon name="arrowLeft" size={16} /> Back
                  </button>
                  <h2 className="font-display text-h2 font-500">Check your email</h2>
                  <p className="mt-2 measure text-body text-bark-600">
                    We sent a 6-digit code to <strong className="text-bark-700">{form.email || "your email"}</strong>.
                    Enter it below. (Prototype: any 6 digits will work.)
                  </p>
                  <form onSubmit={verify} className="mt-6 flex flex-col gap-5">
                    <OtpInput value={otp} onChange={(v) => { setOtp(v); setErrors({}); }} error={errors.otp} />
                    <Button type="submit" size="lg" fullWidth icon="check" loading={loading} disabled={loading}>
                      {loading ? "Verifying…" : "Verify and continue"}
                    </Button>
                    <p className="text-center text-small text-bark-600">
                      Didn't get it?{" "}
                      <button type="button" className="font-700 text-primary hover:text-primary-hover">
                        Resend code
                      </button>
                    </p>
                  </form>
                </motion.div>
              )}

              {/* FORGOT PASSWORD */}
              {mode === "forgot" && (
                <motion.div
                  key="forgot"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={brandTransition}
                >
                  <button
                    onClick={() => { setMode("signin"); setErrors({}); }}
                    className="mb-4 inline-flex min-h-11 items-center gap-1.5 text-button font-700 text-bark-600 hover:text-ink"
                  >
                    <Icon name="arrowLeft" size={16} /> Back to sign in
                  </button>
                  <h2 className="font-display text-h2 font-500">Reset your password</h2>
                  <p className="mt-2 measure text-body text-bark-600">
                    No worries — it happens. Enter your email and we'll send a reset link.
                  </p>
                  <form onSubmit={sendReset} noValidate className="mt-6 flex flex-col gap-5">
                    <Input
                      label="Email"
                      type="email"
                      icon="mail"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                      error={errors.email}
                      autoComplete="email"
                    />
                    <Button type="submit" size="lg" fullWidth icon="arrowRight" loading={loading} disabled={loading}>
                      {loading ? "Sending…" : "Send reset link"}
                    </Button>
                  </form>
                </motion.div>
              )}

              {/* FORGOT — SENT */}
              {mode === "forgot-sent" && (
                <motion.div
                  key="forgot-sent"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={brandTransition}
                  className="flex flex-col gap-5"
                >
                  <Alert tone="success" title="Check your inbox">
                    If an account exists for {form.email || "that email"}, a reset link is on its way. (Prototype —
                    no email is actually sent.)
                  </Alert>
                  <Button onClick={() => setMode("signin")} variant="outline" fullWidth iconLeft="arrowLeft">
                    Back to sign in
                  </Button>
                </motion.div>
              )}

              {/* DONE / SUCCESS */}
              {mode === "done" && (
                <motion.div
                  key="done"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={brandTransition}
                  className="flex flex-col items-center gap-5 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                    <Icon name="checkCircle" size={34} />
                  </span>
                  <h2 className="font-display text-h2 font-500">You're signed in</h2>
                  <p className="measure text-body text-bark-600">
                    Welcome{form.name ? `, ${form.name.split(" ")[0]}` : ""}. This is a front-end prototype, so
                    there's no dashboard yet — but here's where you'd land.
                  </p>
                  <div className="flex w-full flex-col gap-3">
                    <Button to="/webinars" fullWidth icon="arrowRight">
                      Browse free webinars
                    </Button>
                    <Button to="/" variant="outline" fullWidth>
                      Back to home
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-6 text-center text-small text-bark-600">
            By continuing you agree to our{" "}
            <Link to="/contact" className="font-700 text-primary hover:text-primary-hover">terms</Link> and{" "}
            <Link to="/contact" className="font-700 text-primary hover:text-primary-hover">privacy notice</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
