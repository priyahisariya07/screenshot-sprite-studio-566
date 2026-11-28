import { createFileRoute } from "@tanstack/react-router";
import { ProjectsSection } from "@/components/portfolio/projects";
import { portfolioMeta } from "@/lib/portfolio-meta";

export const Route = createFileRoute("/projects")({ head: () => portfolioMeta("Verified Python Project Work", "Documented Python contribution projects: a reproducible Random Password Generator example and HangMan Verification Suite, with Priya's exact individual contributions."), component: ProjectsPage });
function ProjectsPage() { return <ProjectsSection full />; }