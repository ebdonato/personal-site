// Generated at build time by cv-plugin.ts from the card-tui CV markdown.
declare module "virtual:cv" {
  export interface Experience {
    company: string;
    role: string;
    period: string;
    location: string;
    bullets: string[];
  }

  const cv: Record<"pt" | "en", Experience[]>;
  export default cv;
}
