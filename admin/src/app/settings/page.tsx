"use client";

import { useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { SectionCard } from "@/components/SectionCard";
import { recentLogins, settingsToggles, socialConnections } from "@/data/mock";
import { Bell, Check, CreditCard, Github, Mail, PencilLine, ShieldCheck, UserRound } from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "billing", label: "Billing", icon: CreditCard },
] as const;

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [toggles, setToggles] = useState(settingsToggles);

  return (
    <AdminShell
      title="Settings"
      subtitle="Manage your account preferences, security settings, and billing information."
      searchPlaceholder="Search settings..."
    >
      <div className="content-grid">
        <div className="settings-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <button key={tab.id} type="button" className={`chart-tab ${active ? "chart-tab-active" : ""}`} onClick={() => setActiveTab(tab.id)}>
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="settings-layout">
          <div className="content-grid">
            <section className="profile-card">
              <div className="profile-photo-wrap">
                <div className="profile-photo-stack">
                  <Avatar initials="AT" tone="indigo" size="lg" />
                  <button type="button" className="profile-edit-button" aria-label="Edit profile photo">
                    <PencilLine size={14} />
                  </button>
                </div>
                <div>
                  <p className="profile-name">Alex Thompson</p>
                  <p className="profile-role">Product Designer at AdminKit</p>
                </div>
                <div className="profile-pills">
                  <span className="profile-pill">Admin</span>
                  <span className="profile-pill">Pro Tier</span>
                </div>
              </div>
            </section>

            <SectionCard title="Social Connections" subtitle="Connected services for account access and productivity.">
              <div className="connection-list">
                {socialConnections.map((item, index) => (
                  <div key={item.label} className="connection-row">
                    <div className="connection-row-left">
                      <div className="activity-icon activity-icon-neutral">
                        {index === 0 ? <Mail size={16} /> : <Github size={16} />}
                      </div>
                      <div className="user-name">{item.label}</div>
                    </div>
                    <Badge tone={item.tone === "green" ? "success" : "violet"}>{item.state}</Badge>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <SectionCard
            title="Personal Information"
            actions={
              <>
                <button type="button" className="secondary-button pill-button">
                  Cancel
                </button>
                <button type="button" className="primary-cta pill-button" style={{ minHeight: "2.8rem", paddingInline: "1rem" }}>
                  Save Changes
                </button>
              </>
            }
          >
            <div className="form-grid form-grid-2">
              <div className="field">
                <label>First Name</label>
                <input defaultValue="Alex" />
              </div>
              <div className="field">
                <label>Last Name</label>
                <input defaultValue="Thompson" />
              </div>
              <div className="field" style={{ gridColumn: "1 / -1" }}>
                <label>Email Address</label>
                <input defaultValue="alex.thompson@adminkit.pro" />
              </div>
              <div className="field" style={{ gridColumn: "1 / -1" }}>
                <label>Bio</label>
                <textarea defaultValue="Passionate product designer focused on building scalable design systems and high-performance user interfaces for the next generation of SaaS applications." />
              </div>
            </div>

            <div className="preferences-block">
              <div className="preferences-head">
                <div>
                  <h3>Preferences</h3>
                  <p>Personal account settings and visibility controls.</p>
                </div>
              </div>
              <div className="form-grid">
                {toggles.map((toggle) => (
                  <div key={toggle.id} className="switch-row">
                    <div className="switch-copy">
                      <h4>{toggle.label}</h4>
                      <p>{toggle.description}</p>
                    </div>
                    <button
                      type="button"
                      className={`switch ${toggle.value ? "switch-on" : ""}`}
                      aria-pressed={toggle.value}
                      onClick={() =>
                        setToggles((current) =>
                          current.map((entry) => (entry.id === toggle.id ? { ...entry, value: !entry.value } : entry)),
                        )
                      }
                    >
                      <span className="sr-only">{toggle.label}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </div>

        <SectionCard
          title="Active Sessions"
          subtitle="Track devices that are currently signed in to the workspace."
          actions={<button type="button" className="topbar-link" style={{ color: "#dc2626" }}>Terminate All</button>}
        >
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Device</th>
                  <th>Location</th>
                  <th>IP Address</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentLogins.map((session) => (
                  <tr key={session.id}>
                    <td>
                      <div className="user-cell">
                        <div className="activity-icon activity-icon-neutral">
                          <Check size={16} />
                        </div>
                        <span>{session.device}</span>
                      </div>
                    </td>
                    <td>{session.location}</td>
                    <td>{session.ipAddress}</td>
                    <td>
                      <Badge tone={session.tone === "green" ? "success" : "neutral"}>{session.status}</Badge>
                    </td>
                    <td>
                      <button type="button" className="icon-button" aria-label={`Actions for ${session.device}`}>
                        <PencilLine size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
    </AdminShell>
  );
}
