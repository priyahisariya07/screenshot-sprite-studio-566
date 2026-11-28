import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { contributions, profile, type Contribution } from "@/data/portfolio";
import { ExternalButton } from "./shell";
import { SectionHeading } from "./section-heading";

function ContributionRow({ item, index }: { item: Contribution; index: number }) {
  const [details, setDetails] = useState(false);
  return <>
    <tr className="border-b border-border transition-colors hover:bg-muted/50">
      <td className="px-4 py-4 font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</td>
      <th scope="row" className="whitespace-nowrap px-4 py-4 text-left font-mono text-xs font-medium text-primary">{item.taskId}</th>
      <td className="px-4 py-4 font-mono text-xs"><a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary">#{item.number}</a></td>
      <td className="px-4 py-4 text-xs leading-6">{item.title}</td>
      <td className="px-4 py-4"><span className="tag text-success"><span className="size-1.5 rounded-full bg-success" />{item.status}</span></td>
      <td className="px-4 py-4"><div className="flex items-center gap-1"><Button variant="ghost" size="sm" aria-label={`${details ? "Hide" : "Show"} details for ${item.taskId}`} aria-expanded={details} aria-controls={`pr-details-${item.number}`} onClick={() => setDetails(!details)}>Details<ArrowDown className={details ? "rotate-180" : ""} /></Button><ExternalButton href={item.url} variant="ghost">View PR<ArrowUpRight /></ExternalButton></div></td>
    </tr>
    {details && <tr id={`pr-details-${item.number}`} className="border-b border-border bg-card"><td colSpan={6} className="px-6 py-5"><div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
      <div><p className="detail-label mt-0">Problem statement</p><p className="detail-text">{item.problem}</p></div>
      <div><p className="detail-label mt-0">What I changed</p><p className="detail-text">{item.changes}</p></div>
      <div><p className="detail-label mt-0">Technical rationale</p><p className="detail-text">{item.rationale}</p></div>
      <div><p className="detail-label mt-0">Changed files</p><ul className="space-y-1">{item.files.map((file) => <li key={file} className="break-all font-mono text-[10px] leading-5 text-muted-foreground">{file}</li>)}</ul></div>
      <div><p className="detail-label mt-0">Technologies</p><p className="detail-text">{item.technologies.join(" · ")}</p></div>
      <div><p className="detail-label mt-0">Reported verification</p><p className="detail-text">{item.reportedTests} {item.number === 64 ? "test groups" : "tests"} reported in PR evidence.</p></div>
    </div></td></tr>}
  </>;
}

export function ContributionsSection({ full = false }: { full?: boolean }) {
  return <section className="section site-width" id="contributions">
    <SectionHeading number="03" label="Building in the open" title="My S&AI Open-Source Contributions" description="Real code. Thoughtful changes. A little better with every contribution." action={<span className="tag"><Check className="size-3 text-success" />10 verified pull requests</span>} />
    <div className="mb-7 flex flex-wrap gap-3"><ExternalButton href={profile.officialRepository}><Github />Official S&AI Repository <ArrowUpRight /></ExternalButton><ExternalButton href={profile.repository}>View My Repository <ArrowUpRight /></ExternalButton></div>
    <div className="overflow-x-auto rounded-lg border border-border" role="region" aria-label="All ten S&AI pull requests" tabIndex={0}>
      <table className="w-full min-w-[820px] border-collapse text-left">
        <caption className="sr-only">All ten verified S&AI pull requests assigned to their task IDs</caption>
        <thead className="border-b border-border bg-muted/70 font-mono text-[10px] text-muted-foreground"><tr>{["No.", "Task ID", "PR", "Original PR title", "Status", "Links & details"].map((label) => <th scope="col" className="px-4 py-4 font-medium" key={label}>{label}</th>)}</tr></thead>
        <tbody>{contributions.map((item, index) => <ContributionRow key={item.number} item={item} index={index} />)}</tbody>
      </table>
    </div>
    <div className="mt-7 flex flex-wrap items-center justify-between gap-4"><p className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground"><Check className="size-3 text-success" />Authorship, descriptions & changed files checked · Nov 28, 2026</p>{!full ? <Button asChild variant="outline" size="sm"><Link to="/contributions">View all 10 contributions <ArrowRight /></Link></Button> : <ExternalButton href={`${profile.officialRepository}/pulls?q=is%3Apr+author%3Apriyahisariya07`}>View All Contributions <ArrowUpRight /></ExternalButton>}</div>
    <div className="mt-7"><p className="section-description">All ten pull requests were open at verification; no merged status is implied. Test totals are reported in each submitted PR’s evidence, not independently rerun here.</p>{full && <div className="mt-4"><ExternalButton href={profile.github}>View GitHub Profile <ArrowUpRight /></ExternalButton></div>}</div>
  </section>;
}