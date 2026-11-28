import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/portfolio/about";
import { portfolioMeta } from "@/lib/portfolio-meta";

export const Route = createFileRoute("/about")({ head: () => portfolioMeta("About & Learning Journey", "Meet Priya Hisariya, a first-year B.Tech AI & ML student at Newton School of Technology, developing Python, web and open-source skills."), component: AboutPage });
function AboutPage() { return <AboutSection />; }