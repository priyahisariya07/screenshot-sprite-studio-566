import { createFileRoute } from "@tanstack/react-router";
import { SkillsSection } from "@/components/portfolio/skills";
import { portfolioMeta } from "@/lib/portfolio-meta";

export const Route = createFileRoute("/skills")({ head: () => portfolioMeta("Technical Skills", "Priya Hisariya's current toolkit: Python, HTML, CSS, Git and GitHub, with links to verified work and transparent evidence status."), component: SkillsPage });
function SkillsPage() { return <SkillsSection />; }