export type ThemeMode = "light" | "dark";

export type DashboardMetric = {
  label: string;
  value: string;
  delta: string;
  icon: "wallet" | "users" | "rocket";
  tone: "violet" | "blue" | "amber";
};

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "info" | "success" | "warning" | "purple" | "neutral";
};

export type TeamProject = {
  id: string;
  name: string;
  lead: string;
  role: string;
  status: "In Progress" | "Reviewing" | "Planning";
  completion: number;
  progressTone: "indigo" | "amber" | "blue";
};

export type UserRow = {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  activity: string;
  status: "Active" | "Pending" | "Inactive";
  tone: "green" | "amber" | "slate";
  avatarTone: string;
};

export type SessionRow = {
  id: string;
  device: string;
  location: string;
  ipAddress: string;
  status: "Current" | "Inactive";
  tone: "green" | "slate";
};

export type SettingsToggle = {
  id: string;
  label: string;
  description: string;
  value: boolean;
};

export const dashboardMetrics: DashboardMetric[] = [
  {
    label: "Total Revenue",
    value: "$128,430.00",
    delta: "+12.5%",
    icon: "wallet",
    tone: "violet",
  },
  {
    label: "New Users",
    value: "2,543",
    delta: "+8.2%",
    icon: "users",
    tone: "blue",
  },
  {
    label: "Active Projects",
    value: "184",
    delta: "Active",
    icon: "rocket",
    tone: "amber",
  },
];

export const revenueSeries = [
  { day: "Mon", value: 34 },
  { day: "Tue", value: 48 },
  { day: "Wed", value: 43 },
  { day: "Thu", value: 51 },
  { day: "Fri", value: 67 },
  { day: "Sat", value: 54 },
  { day: "Sun", value: 82 },
];

export const activityItems: ActivityItem[] = [
  {
    id: "activity-1",
    title: "Alex Rivera joined the Alpha Team",
    detail: "2 minutes ago",
    time: "Just now",
    tone: "info",
  },
  {
    id: "activity-2",
    title: "Project Phoenix marked as Completed",
    detail: "45 minutes ago",
    time: "Success",
    tone: "success",
  },
  {
    id: "activity-3",
    title: "Subscription renewal failed for CorpX",
    detail: "2 hours ago",
    time: "Attention",
    tone: "warning",
  },
  {
    id: "activity-4",
    title: "Database backup successful for Region West",
    detail: "5 hours ago",
    time: "Backup",
    tone: "purple",
  },
  {
    id: "activity-5",
    title: "System Policy updated by Admin",
    detail: "8 hours ago",
    time: "Policy",
    tone: "neutral",
  },
];

export const teamProjects: TeamProject[] = [
  {
    id: "project-1",
    name: "AdminKit Cloud UI",
    lead: "Sarah Jenkins",
    role: "Product Lead",
    status: "In Progress",
    completion: 75,
    progressTone: "indigo",
  },
  {
    id: "project-2",
    name: "Mobile Auth Protocol",
    lead: "David Miller",
    role: "Engineering",
    status: "Reviewing",
    completion: 90,
    progressTone: "amber",
  },
  {
    id: "project-3",
    name: "Customer Onboarding v2",
    lead: "Elena Kovic",
    role: "Growth",
    status: "Planning",
    completion: 15,
    progressTone: "blue",
  },
];

export const userMetrics = [
  { label: "Total Users", value: "2,458", icon: "users" },
  { label: "Active Now", value: "1,120", icon: "activity" },
  { label: "Pending", value: "45", icon: "hourglass" },
  { label: "Inactive", value: "293", icon: "ban" },
] as const;

export const users: UserRow[] = [
  {
    id: "user-1",
    initials: "JD",
    name: "Jane Doe",
    email: "jane.doe@enterprise.com",
    role: "Admin",
    activity: "2 mins ago",
    status: "Active",
    tone: "green",
    avatarTone: "indigo",
  },
  {
    id: "user-2",
    initials: "MS",
    name: "Marcus Sterling",
    email: "m.sterling@agency.io",
    role: "Editor",
    activity: "1 hour ago",
    status: "Pending",
    tone: "amber",
    avatarTone: "slate",
  },
  {
    id: "user-3",
    initials: "SV",
    name: "Sarah Vance",
    email: "sarah.v@corp.com",
    role: "Viewer",
    activity: "4 days ago",
    status: "Inactive",
    tone: "slate",
    avatarTone: "blue",
  },
  {
    id: "user-4",
    initials: "AK",
    name: "Amina Khan",
    email: "amina@design.pro",
    role: "Admin",
    activity: "Yesterday",
    status: "Active",
    tone: "green",
    avatarTone: "violet",
  },
];

export const recentLogins: SessionRow[] = [
  {
    id: "session-1",
    device: "macOS • Chrome",
    location: "San Francisco, USA",
    ipAddress: "192.168.1.1",
    status: "Current",
    tone: "green",
  },
  {
    id: "session-2",
    device: "iPhone 14 • Safari",
    location: "London, UK",
    ipAddress: "192.168.2.45",
    status: "Inactive",
    tone: "slate",
  },
  {
    id: "session-3",
    device: "Windows • Firefox",
    location: "Berlin, DE",
    ipAddress: "10.0.0.8",
    status: "Inactive",
    tone: "slate",
  },
];

export const settingsToggles: SettingsToggle[] = [
  {
    id: "public-profile",
    label: "Available for projects",
    description: "Shows a status indicator on your public profile.",
    value: true,
  },
  {
    id: "two-factor",
    label: "Two-Factor Authentication",
    description: "Enhance your account security with 2FA.",
    value: false,
  },
];

export const socialConnections = [
  { label: "Google Workspace", state: "Connected", tone: "green" },
  { label: "GitHub", state: "Connect", tone: "indigo" },
] as const;

export const profileHighlights = [
  { label: "Projects", value: "18" },
  { label: "Followers", value: "4.2k" },
  { label: "Completion", value: "96%" },
  { label: "Reviews", value: "142" },
] as const;

export const loginStats = [
  { label: "Uptime SLA", value: "99.9%" },
  { label: "Global Integrations", value: "2k+" },
] as const;

