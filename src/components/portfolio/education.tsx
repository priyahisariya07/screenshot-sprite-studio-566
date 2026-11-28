import { Award, CalendarDays, GraduationCap, Users } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Certificate } from "./certificate";
import hacktoberfest from "@/assets/hacktoberfest-certificate.asset.json";
import vestra from "@/assets/vestra-certificate.asset.json";
import hacktoberfestPreview from "@/assets/hacktoberfest-preview.asset.json";
import vestraPreview from "@/assets/vestra-preview.asset.json";

export function EducationSection() {
  return <>
    <section className="section site-width" id="education" aria-labelledby="education-title">
      <p className="eyebrow">05 / Academic journey</p>
      <h2 id="education-title" className="section-heading">Education</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.1fr_1fr]">
        <div className="timeline"><span className="tag"><CalendarDays className="size-3" />2026 — 2030</span><GraduationCap className="mb-5 mt-7 size-8 text-primary" /><h3 className="text-xl font-semibold leading-8">Newton School of Technology</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">B.Tech in Artificial Intelligence and Machine Learning</p></div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-border pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
          <div><dt className="detail-label mt-0">Degree</dt><dd className="text-sm leading-7">Bachelor of Technology</dd></div>
          <div><dt className="detail-label mt-0">Specialization</dt><dd className="text-sm leading-7">Artificial Intelligence and Machine Learning</dd></div>
          <div><dt className="detail-label mt-0">Academic year</dt><dd className="text-sm leading-7">First Year · 2026</dd></div>
          <div><dt className="detail-label mt-0">Study period</dt><dd className="text-sm leading-7">2026–2030</dd></div>
          <div><dt className="detail-label mt-0">Expected graduation</dt><dd className="text-sm leading-7">2030</dd></div>
          <div><dt className="detail-label mt-0">Current status</dt><dd className="text-sm leading-7">First Year Student</dd></div>
        </dl>
      </div>
    </section>
    <section className="section site-width" id="achievements" aria-label="Achievements and certificates"><SectionHeading number="05" label="Participation & milestones" title="Achievements & Certificates" description="Experiences beyond the classroom." />
    <div className="grid gap-5 sm:grid-cols-2"><article className="work-card"><Award className="mb-5 size-7 text-primary" /><span className="tag">Participation</span><h3 className="card-title mt-4">Hacktoberfest 2026</h3><p className="detail-text mt-3">Participant · Organized with MLH and DEV.</p><p className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground"><CalendarDays className="size-3" />October 24–25, 2026</p><Certificate title="Hacktoberfest" preview={hacktoberfestPreview.url} url={hacktoberfest.url} filename={hacktoberfest.original_filename} /></article><article className="work-card"><Users className="mb-5 size-7 text-electric" /><span className="tag">Team Alpha Edge</span><h3 className="card-title mt-4">VESTRA: THE LAST MARKET</h3><p className="detail-text mt-3">Certificate of Participation · Shark Sphere, Entrepreneurship Cell, Newton School of Technology, Pune.</p><p className="detail-text mt-3">Strategic market analysis, decision-making and teamwork in a live financial trading simulation.</p><Certificate title="VESTRA" preview={vestraPreview.url} url={vestra.url} filename={vestra.original_filename} /></article></div>
  </section></>;
}