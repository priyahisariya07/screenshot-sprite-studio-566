import { ArrowUpRight, Braces, Code2, FileCode2, GitBranch, Github } from "lucide-react";
import { profile } from "@/data/portfolio";
import { ExternalButton } from "./shell";
import { SectionHeading } from "./section-heading";

const categories = [
  { name: "Programming", icon: Braces, items: [{ name: "Python", icon: Code2, description: "Regression tests, reproducible examples and focused code improvements.", url: "https://github.com/S-AI-Projects/geekcomputers-Python/pull/68", label: "Verified Python work" }] },
  { name: "Web Development", icon: FileCode2, items: [{ name: "HTML", icon: FileCode2, description: "Semantic page structure and accessible content.", url: null, label: "Project evidence awaiting confirmation" }, { name: "CSS", icon: Braces, description: "Layouts, visual styling and adaptable interfaces.", url: null, label: "Project evidence awaiting confirmation" }] },
  { name: "Developer Tools", icon: GitBranch, items: [{ name: "Git", icon: GitBranch, description: "Version-controlled changes and task-specific contribution branches.", url: "https://github.com/S-AI-Projects/geekcomputers-Python/pull/62", label: "View contribution" }, { name: "GitHub", icon: Github, description: "Pull requests, code review submissions and open-source collaboration.", url: profile.repository, label: "View repository" }] },
];

export function SkillsSection() {
  return <section className="section site-width" id="skills"><SectionHeading number="02" label="My current toolkit" title="The tools behind the work." description="A focused foundation, growing through hands-on practice." /><div className="grid gap-5 md:grid-cols-3">{categories.map((category) => <div key={category.name} className="work-card"><category.icon className="mb-5 size-6 text-primary" /><h3 className="card-title">{category.name}</h3><div className="mt-5 space-y-5">{category.items.map((item) => <div key={item.name} className="border-t border-border pt-5"><div className="flex items-center gap-2 text-sm font-semibold"><item.icon className="size-4 text-muted-foreground" />{item.name}</div><p className="detail-text mt-2">{item.description}</p>{item.url ? <div className="mt-3"><ExternalButton href={item.url} variant="ghost">{item.label}<ArrowUpRight /></ExternalButton></div> : <p className="mt-3 text-[10px] leading-5 text-muted-foreground">{item.label}</p>}</div>)}</div></div>)}</div></section>;
}