import { AdminShell } from "@/components/AdminShell";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { SectionCard } from "@/components/SectionCard";
import { profileHighlights, recentLogins } from "@/data/mock";
import { Clock3, EllipsisVertical, ShieldCheck, Sparkles, UserPen } from "lucide-react";

export default function ProfilePage() {
  return (
    <AdminShell
      title="Profile"
      subtitle="Review your personal profile, activity, and account security."
      searchPlaceholder="Search profile..."
    >
      <div className="content-grid">
        <section className="profile-banner">
          <div className="profile-head">
            <Avatar initials="AT" tone="indigo" size="lg" />
            <div>
              <h2 className="profile-name">Alex Thompson</h2>
              <p className="profile-role">Product Designer at AdminKit</p>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem", flexWrap: "wrap" }}>
                <Badge tone="violet">Admin</Badge>
                <Badge tone="blue">Pro Tier</Badge>
              </div>
            </div>
          </div>
          <button type="button" className="secondary-button pill-button">
            <UserPen size={16} />
            Edit Profile
          </button>
        </section>

        <section className="profile-highlight-grid">
          {profileHighlights.map((item) => (
            <div key={item.label} className="profile-highlight">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <div className="sessions-grid">
          <SectionCard title="Account Details" subtitle="A quick view of the profile fields connected to your workspace account.">
            <div className="form-grid form-grid-2">
              <div className="field">
                <label>Display Name</label>
                <input defaultValue="Alex Thompson" />
              </div>
              <div className="field">
                <label>Title</label>
                <input defaultValue="Product Designer" />
              </div>
              <div className="field" style={{ gridColumn: "1 / -1" }}>
                <label>Email Address</label>
                <input defaultValue="alex.thompson@adminkit.pro" />
              </div>
              <div className="field" style={{ gridColumn: "1 / -1" }}>
                <label>About</label>
                <textarea defaultValue="Focused on helping teams ship polished SaaS interfaces with systematic design foundations." />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Security" subtitle="Keep an eye on sessions and access state.">
            <div className="connection-list">
              <div className="connection-row">
                <div className="connection-row-left">
                  <div className="activity-icon activity-icon-success">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <p className="user-name">Two-factor authentication</p>
                    <p className="user-email">Enabled for account protection</p>
                  </div>
                </div>
                <Badge tone="success">Active</Badge>
              </div>
              <div className="connection-row">
                <div className="connection-row-left">
                  <div className="activity-icon activity-icon-purple">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <p className="user-name">Recovery codes</p>
                    <p className="user-email">Stored and synced securely</p>
                  </div>
                </div>
                <Badge tone="violet">Updated</Badge>
              </div>
            </div>
          </SectionCard>
        </div>

        <div className="sessions-grid">
          <SectionCard
            title="Recent Sign-Ins"
            subtitle="Recent device activity from your account."
            actions={<span className="topbar-link">View All</span>}
          >
            <div className="activity-list">
              {recentLogins.map((session, index) => (
                <article key={session.id} className="activity-item">
                  <div className={`activity-icon ${index === 0 ? "activity-icon-success" : "activity-icon-neutral"}`}>
                    <Clock3 size={16} />
                  </div>
                  <div>
                    <p className="activity-title">{session.device}</p>
                    <div className="activity-detail">
                      {session.ipAddress} | {session.location}
                    </div>
                  </div>
                  <div className="activity-time">Just now</div>
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Profile Notes" subtitle="Short admin-facing notes and reminders.">
            <div className="connection-list">
              <div className="connection-row">
                <div className="connection-row-left">
                  <div className="activity-icon activity-icon-neutral">
                    <EllipsisVertical size={16} />
                  </div>
                  <div>
                    <p className="user-name">Last updated</p>
                    <p className="user-email">2 hours ago</p>
                  </div>
                </div>
                <Badge tone="neutral">Synced</Badge>
              </div>
              <div className="connection-row">
                <div className="connection-row-left">
                  <div className="activity-icon activity-icon-neutral">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <p className="user-name">Workspace role</p>
                    <p className="user-email">Full access to dashboard controls</p>
                  </div>
                </div>
                <Badge tone="blue">Admin</Badge>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </AdminShell>
  );
}

