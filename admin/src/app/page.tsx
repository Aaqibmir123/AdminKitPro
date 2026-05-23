import { AdminShell } from "@/components/AdminShell";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { LineChart } from "@/components/LineChart";
import { SectionCard } from "@/components/SectionCard";
import { StatCard } from "@/components/StatCard";
import { activityItems, dashboardMetrics, revenueSeries, teamProjects } from "@/data/mock";
import { CalendarDays, CheckCircle2, Cloud, Download, EllipsisVertical, Rocket, Settings2, TriangleAlert, UserRound, Users, Wallet } from "lucide-react";

const iconMap = {
  wallet: <Wallet size={18} strokeWidth={2.1} />,
  users: <Users size={18} strokeWidth={2.1} />,
  rocket: <Rocket size={18} strokeWidth={2.1} />,
};

const activityIconMap = {
  info: { className: "activity-icon-neutral", icon: <UserRound size={16} strokeWidth={2.1} /> },
  success: { className: "activity-icon-success", icon: <CheckCircle2 size={16} strokeWidth={2.1} /> },
  warning: { className: "activity-icon-warning", icon: <TriangleAlert size={16} strokeWidth={2.1} /> },
  purple: { className: "activity-icon-purple", icon: <Cloud size={16} strokeWidth={2.1} /> },
  neutral: { className: "activity-icon-neutral", icon: <Settings2 size={16} strokeWidth={2.1} /> },
} as const;

const projectToneMap = {
  "In Progress": "success",
  Reviewing: "warning",
  Planning: "info",
} as const;

export default function DashboardPage() {
  return (
    <AdminShell
      title="Analytics Overview"
      subtitle="Real-time performance tracking for your organization."
      searchPlaceholder="Search data, projects..."
      actions={
        <>
          <button type="button" className="secondary-button pill-button">
            <CalendarDays size={16} />
            Last 30 Days
          </button>
          <button type="button" className="secondary-button pill-button">
            <Download size={16} />
            Export CSV
          </button>
        </>
      }
    >
      <div className="content-grid">
        <section className="metrics-grid">
          {dashboardMetrics.map((metric) => (
            <StatCard key={metric.label} label={metric.label} value={metric.value} delta={metric.delta} icon={iconMap[metric.icon]} tone={metric.tone} />
          ))}
        </section>

        <div className="two-column-grid">
          <SectionCard
            title="Revenue Trends"
            subtitle="Daily revenue performance and trend momentum."
            actions={
              <div className="chart-toolbar">
                <button type="button" className="chart-tab chart-tab-active">
                  Daily
                </button>
                <button type="button" className="chart-tab">
                  Monthly
                </button>
              </div>
            }
            className="chart-card"
          >
            <LineChart values={revenueSeries.map((point) => point.value)} labels={revenueSeries.map((point) => point.day)} />
          </SectionCard>

          <SectionCard
            title="Recent Activity"
            subtitle="Important account and platform updates."
            actions={
              <a className="topbar-link" href="#">
                View All
              </a>
            }
          >
            <div className="activity-list">
              {activityItems.map((item) => (
                <article key={item.id} className="activity-item">
                  <div className={`activity-icon ${activityIconMap[item.tone].className}`}>
                    {activityIconMap[item.tone].icon}
                  </div>
                  <div>
                    <p className="activity-title">
                      {item.title.includes("Alpha Team") ? (
                        <>
                          <strong>Alex Rivera</strong> joined the Alpha Team
                        </>
                      ) : item.title.includes("Project Phoenix") ? (
                        <>
                          <strong>Project Phoenix</strong> marked as Completed
                        </>
                      ) : item.title.includes("CorpX") ? (
                        <>
                          Subscription renewal failed for <strong>CorpX</strong>
                        </>
                      ) : item.title.includes("Region West") ? (
                        <>
                          Database backup successful for <strong>Region West</strong>
                        </>
                      ) : (
                        <>
                          System Policy updated by <strong>Admin</strong>
                        </>
                      )}
                    </p>
                    <div className="activity-detail">{item.detail}</div>
                  </div>
                  <div className="activity-time">{item.time}</div>
                </article>
              ))}
            </div>
          </SectionCard>
        </div>

        <SectionCard
          title="Team Performance"
          subtitle="Projects, owners, status, and completion details."
          actions={<EllipsisVertical size={18} />}
        >
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Team Lead</th>
                  <th>Status</th>
                  <th>Completion</th>
                </tr>
              </thead>
              <tbody>
                {teamProjects.map((project, index) => (
                  <tr key={project.id}>
                    <td>
                      <div className="user-cell">
                        <Avatar initials={project.lead.split(" ").map((part) => part[0]).join("")} tone={index === 0 ? "indigo" : index === 1 ? "blue" : "violet"} />
                        <div>
                          <p className="user-name">{project.name}</p>
                          <p className="user-email">{project.role}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="user-cell">
                        <Avatar initials={project.lead.split(" ").map((part) => part[0]).join("")} tone={index === 0 ? "indigo" : index === 1 ? "blue" : "slate"} size="sm" />
                        <span>{project.lead}</span>
                      </div>
                    </td>
                    <td>
                      <Badge tone={projectToneMap[project.status]}>{project.status}</Badge>
                    </td>
                    <td>
                      <div className="progress-row">
                        <div className="progress-track">
                          <div className={`progress-bar progress-bar-${project.progressTone}`} style={{ width: `${project.completion}%` }} />
                        </div>
                        <span className="progress-value">{project.completion}%</span>
                      </div>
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
