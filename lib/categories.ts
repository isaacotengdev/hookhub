export type HookCategory =
  | "safety"
  | "automation"
  | "notifications"
  | "security"
  | "testing"
  | "git"
  | "formatting"
  | "monitoring"
  | "other";

export const categoryMeta: Record<HookCategory, { label: string; bg: string; text: string }> = {
  safety:        { label: "Safety",        bg: "bg-red-500/15",    text: "text-red-400"    },
  security:      { label: "Security",      bg: "bg-orange-500/15", text: "text-orange-400" },
  automation:    { label: "Automation",    bg: "bg-blue-500/15",   text: "text-blue-400"   },
  notifications: { label: "Notifications", bg: "bg-yellow-500/15", text: "text-yellow-400" },
  testing:       { label: "Testing",       bg: "bg-green-500/15",  text: "text-green-400"  },
  git:           { label: "Git",           bg: "bg-purple-500/15", text: "text-purple-400" },
  formatting:    { label: "Formatting",    bg: "bg-teal-500/15",   text: "text-teal-400"   },
  monitoring:    { label: "Monitoring",    bg: "bg-pink-500/15",   text: "text-pink-400"   },
  other:         { label: "Other",         bg: "bg-zinc-500/15",   text: "text-zinc-400"   },
};
