import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, GitPullRequest, GraduationCap, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalButton } from "@/components/portfolio/shell";
import { AboutSection } from "@/components/portfolio/about";
import { SkillsSection } from "@/components/portfolio/skills";
import { ContributionsSection } from "@/components/portfolio/contributions";
import { ProjectsSection } from "@/components/portfolio/projects";
import { EducationSection } from "@/components/portfolio/education";
import { ContactSection } from "@/components/portfolio/contact";
import { profile } from "@/data/portfolio";
import { portfolioMeta } from "@/lib/portfolio-meta";

export const Route = createFileRoute("/")({
  head: () => portfolioMeta("Python Developer & AI/ML Student", "Meet Priya Hisariya, a first-year AI & ML student at Newton School of Technology. Explore ten verified S&AI pull requests, Python contribution projects and her learning journey."),
  component: Index,
});

function Index() {
  return <>
    <section className="hero"><div className="site-width hero-content fade-in">
      <div className="avatar" role="img" aria-label="PH initials avatar">PH</div>
      <p className="eyebrow flex items-center justify-center gap-2"><span className="size-1.5 rounded-full bg-success" />Learning. Building. Contributing.</p>
      <h1 className="hero-title">Hi, I'm <span className="gradient-text">Priya Hisariya</span><span className="text-primary">.</span></h1>
      <p className="text-xs font-medium leading-7 text-foreground md:text-sm">B.Tech AI & ML Student <span className="mx-2 text-border">|</span> Python Developer <span className="mx-2 text-border">|</span> Open Source Contributor</p>
      <p className="hero-description">I am a first-year Artificial Intelligence and Machine Learning student at Newton School of Technology, exploring programming, software development and open-source technologies.</p>
      <div className="flex flex-wrap items-center justify-center gap-3"><Button asChild variant="hero" size="lg"><Link to="/projects">Explore My Work <ArrowRight /></Link></Button><Button asChild variant="outline" size="lg"><Link to="/contact"><Mail />Contact Me</Link></Button><ExternalButton href={profile.github} variant="ghost" size="icon"><Github /><span className="sr-only">GitHub</span></ExternalButton><ExternalButton href={profile.linkedin} variant="ghost" size="icon"><Linkedin /><span className="sr-only">LinkedIn</span></ExternalButton></div>
      <div className="hero-facts"><div className="hero-fact"><GitPullRequest className="size-6 text-primary" /><div><p className="text-sm font-semibold">10 S&AI Contributions</p><p className="mt-1 font-mono text-[10px] text-muted-foreground">Verified open-source pull requests</p></div></div><div className="hero-fact"><Code2 className="size-6 text-electric" /><div><p className="text-sm font-semibold">Python & the Web</p><p className="mt-1 font-mono text-[10px] text-muted-foreground">A growing developer toolkit</p></div></div><div className="hero-fact"><GraduationCap className="size-6 text-primary" /><div><p className="text-sm font-semibold">Newton School of Technology</p><p className="mt-1 font-mono text-[10px] text-muted-foreground">B.Tech AI & ML · Class of 2030</p></div></div></div>
      <a href="#contributions" className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] text-muted-foreground">A little of what I've been building <ArrowDown className="size-3" /></a>
    </div></section>
    <ContributionsSection />
    <ProjectsSection />
    <AboutSection />
    <SkillsSection />
    <EducationSection />
    <ContactSection />
    <div className="site-width flex justify-end py-4"><ExternalButton href={profile.repository} variant="ghost">Explore my repository<ArrowUpRight /></ExternalButton></div>
  </>;
}
