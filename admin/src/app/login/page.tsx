"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Cloud, Eye, Fingerprint, Lock, Mail, ShieldCheck } from "lucide-react";
import { writeAdminSession } from "@/utils/adminSession";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    writeAdminSession("adminkit-mock-session", { email });
    router.replace("/");
  };

  return (
    <main className="auth-stage">
      <div className="auth-card">
        <div className="auth-logo">
          <ShieldCheck size={24} />
        </div>
        <h1>AdminKit Pro</h1>
        <p>Welcome back. Please enter your details.</p>

        <div className="auth-social-grid">
          <button type="button" className="auth-social-button">
            <ShieldCheck size={16} />
            Google
          </button>
          <button type="button" className="auth-social-button">
            <Cloud size={16} />
            Azure AD
          </button>
        </div>

        <div className="divider">or continue with email</div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="email">Email Address</label>
            <div className="auth-input">
              <Mail size={16} className="field-icon" />
              <input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <div className="auth-password-row">
              <label htmlFor="password">Password</label>
              <a href="#" className="auth-link">
                Forgot password?
              </a>
            </div>
            <div className="auth-input">
              <Lock size={16} className="field-icon" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="********"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="icon-button"
                style={{ position: "absolute", right: "0.35rem", top: "0.25rem" }}
                onClick={() => setShowPassword((current) => !current)}
                aria-label="Toggle password visibility"
              >
                <Eye size={16} />
              </button>
            </div>
          </div>

          <label className="auth-checkbox-row">
            <input type="checkbox" defaultChecked />
            Remember me for 30 days
          </label>

          <button type="submit" className="auth-submit">
            Sign In <ArrowRight size={18} style={{ verticalAlign: "middle", marginLeft: 6 }} />
          </button>
        </form>

        <div className="auth-footer">
          Don&apos;t have an account? <a href="#" className="auth-link">Request Access</a>
        </div>

        <div className="auth-footer-badges">
          <span>
            <ShieldCheck size={14} style={{ verticalAlign: "middle" }} /> SOC2 Compliant
          </span>
          <span>
            <Fingerprint size={14} style={{ verticalAlign: "middle" }} /> 256-bit AES
          </span>
        </div>
      </div>

      <section className="auth-side">
        <div className="auth-side-panel">
          <h2>Empower your workflow with precision.</h2>
          <p>AdminKit Pro provides the enterprise-grade tools needed to manage complex infrastructure with minimalist clarity and high-performance data insights.</p>
          <div className="auth-side-stats">
            <div className="auth-side-stat">
              <span>Uptime SLA</span>
              <strong>99.9%</strong>
            </div>
            <div className="auth-side-stat">
              <span>Global Integrations</span>
              <strong>2k+</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

