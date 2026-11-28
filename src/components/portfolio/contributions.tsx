import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, GitPullRequest, Github } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { contributions, profile, type Contribution } from "@/data/portfolio";
import { ExternalButton } from "./shell";
import { SectionHeading } from "./section-heading";

function ContributionCard({ item, expanded }: { item: Contribution; expanded: boolean }) {
  const [details, setDetails] = useState(expanded);
  return <article className="work-card flex flex-col">
    <div className="mb-5 flex items-center justify-between gap-2"><span className="flex items-center gap-2 font-mono text-[10px] text-primary"><GitPullRequest className="size-4" />{item.taskId}</span><span className="tag text-success"><span className="size-1.5 rounded-full bg-success" />{item.status}</span></div>
    <h3 className="card-title">{item.topic}</h3><p className="mt-2 font-mono text-[10px] text-muted-foreground">S-AI-Projects / geekcomputers-Python · #{item.number}</p>
    <p className="mt-4 text-xs leading-7 text-muted-foreground">{item.problem}</p>
    <div className="mt-5 flex flex-wrap gap-2"><span className="tag"><Code2 className="size-3" />Python</span><span className="tag">{item.reportedTests} {item.reportedTests === 3 && item.number === 64 ? "test groups" : "tests"} reported</span></div>
    {details && <div id={`pr-details-${item.number}`} className="mt-3 border-t border-border pt-2">
      <p className="detail-label">Original PR title</p><p className="detail-text">{item.title}</p>
      <p className="detail-label">What I changed</p><p className="detail-text">{item.changes}</p>
      <p className="detail-label">Why this approach</p><p className="detail-text">{item.rationale}</p>
      <p className="detail-label">Changed files</p><ul className="space-y-1">{item.files.map((file) => <li key={file} className="break-all font-mono text-[10px] leading-5 text-muted-foreground">{file}</li>)}</ul>
      <p className="detail-label">Technologies</p><p className="detail-text">{item.technologies.join(" · ")}</p>
    </div>}
    <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-4"><Button variant="ghost" size="sm" className="px-0 text-xs" aria-expanded={details} aria-controls={`pr-details-${item.number}`} onClick={() => setDetails(!details)}>{details ? "Less detail" : "Task details"}<ArrowDown className={details ? "rotate-180" : ""} /></Button><ExternalButton href={item.url} variant="ghost">View PR <ArrowUpRight /></ExternalButton></div>
  </article>;
}

export function ContributionsSection({ full = false }: { full?: boolean }) {
  return <section className="section site-width" id="contributions">
    <SectionHeading number="03" label="Building in the open" title="My S&AI Open-Source Contributions" description="Real code. Thoughtful changes. A little better with every contribution." action={<span className="tag"><Check className="size-3 text-success" />10 verified pull requests</span>} />
    <div className="mb-7 flex flex-wrap gap-3"><ExternalButton href={profile.officialRepository}><Github />Official S&AI Repository <ArrowUpRight /></ExternalButton><ExternalButton href={profile.repository}>View My Repository <ArrowUpRight /></ExternalButton></div>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{(full ? contributions : contributions.slice(0, 3)).map((item) => <ContributionCard key={item.number} item={item} expanded={full} />)}</div>
    <div className="mt-7 flex flex-wrap items-center justify-between gap-4"><p className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground"><Check className="size-3 text-success" />Authorship, descriptions & changed files checked · Nov 28, 2026</p>{!full ? <Button asChild variant="outline" size="sm"><Link to="/contributions">View all 10 contributions <ArrowRight /></Link></Button> : <ExternalButton href={`${profile.officialRepository}/pulls?q=is%3Apr+author%3Apriyahisariya07`}>View All Contributions <ArrowUpRight /></ExternalButton>}</div>
    {full && <div className="mt-7"><p className="section-description">All ten pull requests were open at verification; no merged status is implied. Test totals are reported in each submitted PR’s evidence, not independently rerun here.</p><div className="mt-4"><ExternalButton href={profile.github}>View GitHub Profile <ArrowUpRight /></ExternalButton></div></div>}
  </section>;
}