import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/portfolio/contact";
import { portfolioMeta } from "@/lib/portfolio-meta";

export const Route = createFileRoute("/contact")({ head: () => portfolioMeta("Contact & Connect", "Connect with Priya Hisariya by email, GitHub or LinkedIn for learning, open-source collaboration and exchanging ideas."), component: ContactPage });
function ContactPage() { return <ContactSection />; }