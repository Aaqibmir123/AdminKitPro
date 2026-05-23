type AvatarProps = {
  initials: string;
  tone?: "indigo" | "blue" | "violet" | "slate";
  size?: "sm" | "md" | "lg";
};

const toneMap = {
  indigo: "avatar-tone-indigo",
  blue: "avatar-tone-blue",
  violet: "avatar-tone-violet",
  slate: "avatar-tone-slate",
} as const;

const sizeMap = {
  sm: "avatar-sm",
  md: "avatar-md",
  lg: "avatar-lg",
} as const;

export function Avatar({ initials, tone = "indigo", size = "md" }: AvatarProps) {
  return <div className={`avatar ${toneMap[tone]} ${sizeMap[size]}`}>{initials}</div>;
}

