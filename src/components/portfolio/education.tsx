import { Award, CalendarDays, GraduationCap, Users } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Certificate } from "./certificate";
import hacktoberfest from "@/assets/hacktoberfest-certificate.asset.json";
import vestra from "@/assets/vestra-certificate.asset.json";
import hacktoberfestPreview from "@/assets/hacktoberfest-preview.asset.json";
import vestraPreview from "@/assets/vestra-preview.asset.json";

export function EducationSection() {
  return <section className="section site-width" id="education"><SectionHeading number="05" label="Learning & milestones" title="A journey just getting started." description="Education, participation and experiences that shape how I think." />
    <div className="grid gap-10 lg:grid-cols-[.85fr_1.4fr]"><div className="timeline"><span className="tag"><CalendarDays className="size-3" />2026 — 2030</span><GraduationCap className="mb-5 mt-7 size-7 text-primary" /><h3 className="card-title">Newton School of Technology</h3><p className="mt-3 text-sm leading-7">B.Tech in Artificial Intelligence<br />and Machine Learning</p><p className="mt-3 text-xs text-muted-foreground">First Year Student · Expected graduation 2030</p></div>
    <div className="grid gap-5 sm:grid-cols-2"><article className="work-card"><Award className="mb-5 size-7 text-primary" /><span className="tag">Participation</span><h3 className="card-title mt-4">Hacktoberfest 2026</h3><p className="detail-text mt-3">Participant · Organized with MLH and DEV.</p><p className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground"><CalendarDays className="size-3" />October 24–25, 2026</p><Certificate title="Hacktoberfest" preview={hacktoberfestPreview.url} url={hacktoberfest.url} filename={hacktoberfest.original_filename} /></article><article className="work-card"><Users className="mb-5 size-7 text-electric" /><span className="tag">Team Alpha Edge</span><h3 className="card-title mt-4">VESTRA: THE LAST MARKET</h3><p className="detail-text mt-3">Certificate of Participation · Shark Sphere, Entrepreneurship Cell, Newton School of Technology, Pune.</p><p className="detail-text mt-3">Strategic market analysis, decision-making and teamwork in a live financial trading simulation.</p><Certificate title="VESTRA" preview={vestraPreview.url} url={vestra.url} filename={vestra.original_filename} /></article></div></div>
  </section>;
}