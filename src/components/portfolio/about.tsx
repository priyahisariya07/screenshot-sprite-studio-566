import { ArrowUpRight, GraduationCap, Pencil, Sparkles } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { ExternalButton } from "./shell";

export function AboutSection() {
  const [objective, setObjective] = useState<string>(profile.careerObjective);
  return <section className="section site-width" id="about"><SectionHeading number="01" label="A little about me" title="Curiosity is where it starts." />
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]"><div><p className="section-description text-sm">I am Priya Hisariya, a first-year B.Tech student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology. I am developing my programming and software development skills through Python, HTML, CSS, Git and GitHub. Through S&AI open-source contributions and practical projects, I am gaining hands-on experience and strengthening my technical abilities.</p><div className="mt-7 flex flex-wrap gap-2"><span className="tag"><Sparkles className="size-3" />Artificial Intelligence</span><span className="tag">Software Development</span><span className="tag">Open Source</span></div><div className="mt-7"><ExternalButton href={profile.github}>Follow my learning journey <ArrowUpRight /></ExternalButton></div></div>
    <div><dl className="grid grid-cols-2 gap-x-5 gap-y-5 border-b border-border pb-6"><div><dt className="detail-label mt-0">Name</dt><dd className="text-xs">Priya Hisariya</dd></div><div><dt className="detail-label mt-0">Academic year</dt><dd className="text-xs">First Year · 2026</dd></div><div><dt className="detail-label mt-0">Degree</dt><dd className="text-xs leading-6">B.Tech in AI & Machine Learning</dd></div><div><dt className="detail-label mt-0">Institution</dt><dd className="text-xs leading-6">Newton School of Technology</dd></div></dl><label htmlFor="career-objective" className="mb-3 mt-6 flex items-center gap-2 text-xs"><Pencil className="size-3 text-primary" />Career objective</label><textarea id="career-objective" className="objective" aria-label="Career objective" value={objective} onChange={(event) => setObjective(event.target.value)} /><p className="mt-2 text-[10px] text-muted-foreground">Personal draft · not saved after leaving this page</p></div></div>
    <div className="mt-10 flex items-center gap-3 border-t border-border pt-6 text-xs text-muted-foreground"><GraduationCap className="size-5 text-primary" />Learning today. Building for tomorrow.</div>
  </section>;
}