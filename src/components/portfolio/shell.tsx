import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Contributions", to: "/contributions" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/contact" },
] as const;

export function ExternalButton({ href, children, variant = "outline", size = "sm" }: { href: string; children: ReactNode; variant?: "outline" | "hero" | "ghost"; size?: "sm" | "lg" | "icon" }) {
  return <Button asChild variant={variant} size={size}><a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">{children}</a></Button>;
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-background focus:p-4">Skip to content</a>
    <header className="site-header">
      <div className="site-width flex h-[76px] items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3" aria-label="Priya Hisariya home"><span className="brand-mark">PH</span><span className="text-sm font-bold">Priya<span className="text-primary">.</span></span></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">{navigation.map((item) => <Link key={item.to} to={item.to} className="nav-link" aria-current={pathname === item.to ? "page" : undefined}>{item.label}</Link>)}</nav>
        <div className="flex items-center gap-2"><ExternalButton href={profile.github}><Github /> GitHub <ArrowUpRight /></ExternalButton><Button className="lg:hidden" variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="site-width grid grid-cols-2 gap-5 border-t border-border py-6 lg:hidden">{navigation.map((item) => <Link key={item.to} to={item.to} className="nav-link" aria-current={pathname === item.to ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>}
    </header>
    <main id="main">{children}</main>
    <footer className="site-width py-9">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center"><Link to="/" className="flex items-center gap-3 text-sm font-semibold"><span className="brand-mark">PH</span>Priya Hisariya</Link><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">{navigation.slice(1).map((item) => <Link key={item.to} to={item.to} className="nav-link">{item.label}</Link>)}</nav></div>
      <div className="mt-8 flex flex-col justify-between gap-5 border-t border-border pt-6 sm:flex-row sm:items-center"><p className="text-[11px] text-muted-foreground">© 2026 · Designed and developed by Priya Hisariya</p><div className="flex gap-2"><Button asChild variant="ghost" size="icon"><a href={`mailto:${profile.email}`} aria-label="Email Priya" title="Email Priya"><Mail /></a></Button><Button asChild variant="ghost" size="icon"><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub"><Github /></a></Button><Button asChild variant="ghost" size="icon"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><Linkedin /></a></Button></div></div>
    </footer>
  </>;
}