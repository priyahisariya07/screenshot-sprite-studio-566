import { createFileRoute } from "@tanstack/react-router";
import { EducationSection } from "@/components/portfolio/education";
import { portfolioMeta } from "@/lib/portfolio-meta";

export const Route = createFileRoute("/education")({ head: () => portfolioMeta("Education & Achievements", "Priya Hisariya's 2026–2030 B.Tech AI & ML education, Hacktoberfest 2026 participation and VESTRA Team Alpha Edge trading simulation achievement."), component: EducationPage });
function EducationPage() { return <EducationSection />; }