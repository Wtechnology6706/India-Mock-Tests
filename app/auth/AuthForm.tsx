"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [clientLoadedAt] = useState<number>(() => Date.now());
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function fillAdminDemo() {
    setEmail("admin@sarkaripractice.com");
    setPassword("Admin@123456");
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const reqBody = isRegister
        ? { displayName, email, password, hp_website: honeypot, clientTimestamp: clientLoadedAt }
        : { displayName, email, password };

      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqBody),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Something went wrong.");
        setLoading(false);
        return;
      }

      let destination = data.user?.role === "admin" ? "/admin" : "/dashboard";
      if (typeof window !== "undefined") {
        const urlParams = new URLSearchParams(window.location.search);
        const redirectParam = urlParams.get("redirect");
        if (redirectParam && redirectParam.startsWith("/") && !redirectParam.startsWith("//")) {
          destination = redirectParam;
        }
      }
      window.location.href = destination;
    } catch {
      setError("Network error while connecting to authentication service.");
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-art">
        <Link className="logo" href="/">
          <span className="logo-mark">S</span>
          <span>
            Sarkari Practice<span className="logo-dot">.</span>
          </span>
        </Link>
        <div className="auth-quote">
          <span>✦</span>
          <h2>
            Make every
            <br />
            <em>attempt count.</em>
          </h2>
          <p>Clear practice. Honest progress. A calmer way to prepare.</p>
        </div>
        <div className="auth-orbit orbit-one" />
        <div className="auth-orbit orbit-two" />
      </div>
      <section className="auth-panel">
        <Link className="auth-back" href="/">
          ← Back to Sarkari Practice
        </Link>
        <div className="auth-heading">
          <span className="kicker">{isRegister ? "WELCOME TO SARKARI PRACTICE" : "WELCOME BACK"}</span>
          <h1>{isRegister ? "Start with a clearer plan." : "Pick up where you left off."}</h1>
          <p>
            {isRegister
              ? "Create your free account and begin with one focused test."
              : "Log in to continue your practice and keep your progress together."}
          </p>
        </div>

        <form onSubmit={submit}>
          {isRegister && (
            <div
              style={{
                position: "absolute",
                left: "-9999px",
                opacity: 0,
                height: 0,
                width: 0,
                overflow: "hidden",
                pointerEvents: "none",
              }}
              aria-hidden="true"
              tabIndex={-1}
            >
              <label htmlFor="reg_hp_website">Leave this field blank</label>
              <input
                id="reg_hp_website"
                type="text"
                name="hp_website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
          )}
          {isRegister && (
            <label>
              Display name
              <input
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={isRegister ? "At least 8 characters" : "Your password"}
              autoComplete={isRegister ? "new-password" : "current-password"}
              minLength={isRegister ? 8 : undefined}
              required
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button className="auth-submit" disabled={loading}>
            {loading ? "Please wait..." : isRegister ? "Create free account →" : "Log in →"}
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? "Already have an account?" : "New to Sarkari Practice?"}{" "}
          <Link href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
        <small className="auth-legal">By continuing, you agree to our terms and privacy policy.</small>
      </section>
    </main>
  );
}
