export type Theme = {
  primary: string;
  primaryHover: string;
  accent: string;
  background: string;
  surface: string;
  border: string;
  text: string;
  textMuted: string;
  textInverse: string;
  heroBg: string;
  heroText: string;
  fontBody: string;
  ligterbg?:string;
  fontHeading: string;
};


export const chemicalsTheme: Theme = {
  primary: "#c8102e",
  primaryHover: "#a00d26",
  accent: "#f59e0b",

  background: "#ffffff",
  surface: "#f7f7f8",
  border: "#e5e7eb",

  text: "#111827",
  textMuted: "#6b7280",
  textInverse: "#ffffff",

  heroBg: "#0f172a",
  heroText: "#ffffff",

  fontBody: "var(--font-inter), system-ui, sans-serif",
  fontHeading: "var(--font-inter), system-ui, sans-serif",
};