import { createFileRoute } from "@tanstack/react-router";
import { ContributionsSection } from "@/components/portfolio/contributions";
import { portfolioMeta } from "@/lib/portfolio-meta";

export const Route = createFileRoute("/contributions")({ head: () => portfolioMeta("10 Verified S&AI Contributions", "Explore Priya Hisariya's ten verified S&AI pull requests, tasks R25-T051 through R25-T060, with original titles, changed files and technical rationale."), component: ContributionsPage });
function ContributionsPage() { return <ContributionsSection full />; }