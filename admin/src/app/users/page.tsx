import { AdminShell } from "@/components/AdminShell";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { SectionCard } from "@/components/SectionCard";
import { StatCard } from "@/components/StatCard";
import { recentLogins, userMetrics, users } from "@/data/mock";
import { Activity, Ban, Download, Filter, Hourglass, MessageSquare, UsersRound, EllipsisVertical } from "lucide-react";

const metricIconMap = {
  users: <UsersRound size={18} strokeWidth={2.1} />,
  activity: <Activity size={18} strokeWidth={2.1} />,
  hourglass: <Hourglass size={18} strokeWidth={2.1} />,
  ban: <Ban size={18} strokeWidth={2.1} />,
} as const;

const toneMap = {
  Active: "success",
  Pending: "warning",
  Inactive: "neutral",
} as const;

export default function UsersPage() {
  return (
    <AdminShell
      title="Team Members"
      subtitle="Manage your team members and their account permissions."
      searchPlaceholder="Search users..."
      actions={
        <>
          <button type="button" className="secondary-button pill-button">
            <Filter size={16} />
            Filters
          </button>
          <button type="button" className="secondary-button pill-button">
            <Download size={16} />
            Export CSV
          </button>
        </>
      }
    >
      <div className="content-grid">
        <section className="metrics-grid metrics-grid-four">
          {userMetrics.map((metric, index) => (
            <StatCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              delta={index === 2 ? "Pending" : index === 3 ? "Inactive" : index === 1 ? "Live" : "Total"}
              icon={metricIconMap[metric.icon]}
              tone={index === 0 ? "violet" : index === 1 ? "blue" : index === 2 ? "amber" : "neutral"}
            />
          ))}
        </section>

        <div className="table-shell">
          <div className="table-topbar">
            <div className="table-title">
              Users List <Badge tone="violet" className="table-tag">12 New Today</Badge>
            </div>
            <div className="table-toolbar">
              <button type="button" className="secondary-button pill-button">
                <Filter size={16} />
                Role: All
              </button>
            </div>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: 52 }}>
                    <input type="checkbox" aria-label="Select all users" />
                  </th>
                  <th>Member</th>
                  <th>Role</th>
                  <th>Last Activity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <input type="checkbox" aria-label={`Select ${user.name}`} />
                    </td>
                    <td>
                      <div className="user-cell">
                        <Avatar initials={user.initials} tone={user.avatarTone as "indigo" | "blue" | "violet" | "slate"} />
                        <div>
                          <p className="user-name">{user.name}</p>
                          <p className="user-email">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="role-pill">{user.role}</span>
                    </td>
                    <td>{user.activity}</td>
                    <td>
                      <Badge tone={toneMap[user.status]}>{user.status}</Badge>
                    </td>
                    <td>
                      <button type="button" className="icon-button" aria-label={`Actions for ${user.name}`}>
                        <EllipsisVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <div>Showing 1 - 4 of 2,458 users</div>
            <div className="pagination">
              <button type="button" aria-label="Previous page">
                {"<"}
              </button>
              <button type="button" className="pagination-active">
                1
              </button>
              <button type="button">2</button>
              <button type="button">3</button>
              <button type="button">...</button>
              <button type="button">615</button>
              <button type="button" aria-label="Next page">
                {">"}
              </button>
            </div>
          </div>
        </div>

        <div className="sessions-grid">
          <SectionCard
            title="Recent Logins"
            subtitle="Latest device and location activity for this workspace."
            actions={<a href="#" className="topbar-link">View All</a>}
          >
            <div className="connection-list">
              {recentLogins.map((session) => (
                <div key={session.id} className="connection-row">
                  <div className="connection-row-left">
                    <div className="activity-icon activity-icon-neutral">
                      <UsersRound size={16} />
                    </div>
                    <div>
                      <p className="user-name">{session.device}</p>
                      <p className="user-email">
                        {session.ipAddress} | {session.location}
                      </p>
                    </div>
                  </div>
                  <Badge tone={session.tone === "green" ? "success" : "neutral"}>{session.status}</Badge>
                </div>
              ))}
            </div>
          </SectionCard>

          <section className="support-card">
            <div className="support-icon">
              <MessageSquare size={18} />
            </div>
            <h3>Quick Support</h3>
            <p>Having trouble managing permissions? Our support team is available 24/7 for Enterprise customers.</p>
            <div className="support-actions">
              <button type="button" className="support-primary">
                Start Chat
              </button>
              <button type="button" className="support-secondary">
                Visit Docs
              </button>
            </div>
          </section>
        </div>
      </div>
    </AdminShell>
  );
}

