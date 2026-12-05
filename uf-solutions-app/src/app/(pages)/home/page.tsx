import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Monitor,
  Smartphone,
  Settings,
  Workflow,
  ArrowRight,
  CheckCircle2,
  FileText,
  Code,
  Rocket,
  Wrench,
  Search,
  MessageSquare,
  Quote,
  Star,
  Mail,
  Check,
  type LucideIcon,
} from "lucide-react";

/**
 * NOTES
 * - Server Component (no "use client"): metadata export works, HTML is
 *   server-rendered, less client JS.
 * - Metadata, canonical, Open Graph, Twitter card and JSON-LD
 *   (Service + Review + AggregateRating) are kept for SEO.
 * - One <h1>, <h2> per section, <h3>/<h4> for cards and steps.
 * - Decorative icons use aria-hidden. Marquee duplicate is aria-hidden.
 * - "Read More" links carry an sr-only descriptive suffix.
 * - Hero stats use a valid <dl> (dt -> dd order, flex-col-reverse for layout).
 * - HERO REDESIGN: centered layout, placeholder dashboard card removed,
 *   one clear primary CTA, reassurance line, stats bar under the CTAs.
 * - HOW WE WORK REDESIGN: two full-width "path" rows. Each row has a
 *   "who this is for" panel on the left and a horizontal step timeline on
 *   the right (stacks vertically on mobile). Data-driven from `paths`.
 * - Copy follows ASD-STE100 (short, active sentences). Testimonial quotes
 *   are unchanged.
 * - TODO: replace SITE_URL, SITE_NAME, OG image, emails and avatars.
 */

const SITE_URL = "https://www.example.com"; // TODO: replace with your real domain
const SITE_NAME = "Your Company Name"; // TODO: replace with your real business name
const OG_IMAGE = `${SITE_URL}/og-image.jpg`; // TODO: add a real 1200x630 image

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | Custom Web, Mobile, and Software Development`,
  description:
    "We build custom web applications, mobile apps, and software. We automate your work processes and remove problems in your business. Ask for a free quote today.",
  keywords: [
    "custom software development",
    "web application development",
    "mobile app development",
    "custom POS systems",
    "clinic management systems",
    "workflow automation services",
    "software consulting",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Custom Web, Mobile, and Software Development`,
    description:
      "We build web systems, mobile apps, and business tools. We design each tool for your business.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} -- engineering digital transformation`,
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Custom Web, Mobile, and Software Development`,
    description:
      "We build web systems, mobile apps, and business tools. We design each tool for your business.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

type IconType = LucideIcon;

interface ServiceCardProps {
  title: string;
  desc: string;
  icon: IconType;
  href: string;
}

function ServiceCard({ title, desc, icon: Icon, href }: ServiceCardProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group">
      <div>
        <div
          className="w-14 h-14 rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
          aria-hidden="true"
        >
          <Icon size={28} />
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-6">{desc}</p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[color-mix(in_srgb,var(--accent)_100%,white_25%)] hover:text-white transition-colors group/btn"
      >
        Read More <span className="sr-only">about {title}</span>
        <ArrowRight size={16} aria-hidden="true" className="group-hover/btn:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  rating: number;
  email: string;
  avatar: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          aria-hidden="true"
          className={i < rating ? "fill-amber-400 text-amber-400" : "fill-transparent text-white/20"}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t, decorative = false }: { t: Testimonial; decorative?: boolean }) {
  return (
    <figure
      aria-hidden={decorative || undefined}
      className="w-[320px] sm:w-[380px] shrink-0 bg-white/[0.02] border border-white/10 rounded-2xl p-8 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <Quote size={28} aria-hidden="true" className="text-[var(--accent)]/20" />
          <StarRating rating={t.rating} />
        </div>
        <blockquote className="text-white/80 text-sm leading-relaxed italic">
          <p>&ldquo;{t.quote}&rdquo;</p>
        </blockquote>
      </div>
      <figcaption className="mt-8 pt-4 border-t border-white/5 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={t.avatar}
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          className="w-10 h-10 rounded-full border border-white/10 shrink-0"
          loading="lazy"
        />
        <div className="min-w-0">
          <p className="text-sm font-bold text-white truncate">{t.author}</p>
          <p className="text-xs text-white/40 mt-0.5 truncate">{t.role}</p>
          <a
            href={`mailto:${t.email}`}
            tabIndex={decorative ? -1 : 0}
            className="text-xs text-[var(--accent)]/80 hover:text-[var(--accent)] mt-1 flex items-center gap-1 truncate transition-colors"
          >
            <Mail size={11} aria-hidden="true" className="shrink-0" />
            <span className="truncate">{t.email}</span>
          </a>
        </div>
      </figcaption>
    </figure>
  );
}

/* ---------- HOW WE WORK: data + components ---------- */

type Tone = "emerald" | "blue";

interface Step {
  title: string;
  desc: string;
  icon: IconType;
  note?: string;
  highlight?: boolean;
}

interface Path {
  id: string;
  label: string;
  title: string;
  forWho: string;
  checks: string[];
  tone: Tone;
  icon: IconType;
  steps: Step[];
}

// Full class strings (not template-built) so Tailwind can detect them.
const TONES: Record<
  Tone,
  { iconBox: string; text: string; badge: string; badgeHi: string; card: string; cardHi: string }
> = {
  emerald: {
    iconBox: "bg-emerald-500/10 text-emerald-400",
    text: "text-emerald-400",
    badge: "border-white/15 text-white",
    badgeHi: "border-emerald-500/60 bg-emerald-500/15 text-emerald-300",
    card: "border-white/10 bg-white/[0.03]",
    cardHi: "border-emerald-500/30 bg-emerald-500/[0.06]",
  },
  blue: {
    iconBox: "bg-blue-500/10 text-blue-400",
    text: "text-blue-400",
    badge: "border-white/15 text-white",
    badgeHi: "border-blue-500/60 bg-blue-500/15 text-blue-300",
    card: "border-white/10 bg-white/[0.03]",
    cardHi: "border-blue-500/30 bg-blue-500/[0.06]",
  },
};

const paths: Path[] = [
  {
    id: "path-clear-plan",
    label: "Path 1",
    title: "Clear Plan",
    forWho: "Use this path if you know what you need to build.",
    checks: [
      "You have clear requirements",
      "You have technical specifications",
      "You have defined work processes",
    ],
    tone: "emerald",
    icon: CheckCircle2,
    steps: [
      {
        title: "Proposal",
        desc: "We write a plan with a timeline. The plan states the system limits.",
        icon: FileText,
        note: "If you reject the plan, we change it and send a new one. If you approve, we start work.",
      },
      {
        title: "Development",
        desc: "We write the code. We test each change against the plan.",
        icon: Code,
      },
      {
        title: "Updates",
        desc: "We send regular reports and show new features. You check our work at each step.",
        icon: MessageSquare,
      },
      {
        title: "Deployment",
        desc: "We test the complete system. Then we move it to the live environment.",
        icon: Rocket,
        highlight: true,
      },
    ],
  },
  {
    id: "path-discovery",
    label: "Path 2",
    title: "Discovery",
    forWho: "Use this path if you know the problem, but not the software you need.",
    checks: [
      "You have process or growth problems",
      "You do not know what to build",
      "You want an expert plan first",
    ],
    tone: "blue",
    icon: Search,
    steps: [
      {
        title: "Analysis",
        desc: "We study your business processes. We find your rules, problems, and system connections.",
        icon: Search,
      },
      {
        title: "Design",
        desc: "Our engineers find the real technical problem. We design a custom solution and give you an exact plan.",
        icon: FileText,
      },
      {
        title: "1-month free support",
        desc: "After launch, we give you 1 month of free support. We monitor the system and fix any issue.",
        icon: Wrench,
        highlight: true,
      },
    ],
  },
];

function PathRow({ path }: { path: Path }) {
  const tone = TONES[path.tone];
  const Icon = path.icon;
  const cols = path.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <article
      aria-labelledby={`${path.id}-title`}
      className="grid lg:grid-cols-[300px_1fr] gap-8 lg:gap-12 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:p-10"
    >
      {/* Who this path is for */}
      <div className="lg:border-r lg:border-white/10 lg:pr-10">
        <div className="flex items-center gap-3 mb-5">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center ${tone.iconBox}`}
            aria-hidden="true"
          >
            <Icon size={22} />
          </div>
          <div>
            <p className="text-xs text-white/40">{path.label}</p>
            <h3 id={`${path.id}-title`} className="text-xl font-bold text-white leading-tight">
              {path.title}
            </h3>
          </div>
        </div>
        <p className="text-sm text-white/60 leading-relaxed mb-5">{path.forWho}</p>
        <ul className="space-y-2.5">
          {path.checks.map((c) => (
            <li key={c} className="flex items-start gap-2.5 text-sm text-white/75">
              <Check size={16} aria-hidden="true" className={`mt-0.5 shrink-0 ${tone.text}`} />
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Steps */}
      <ol className={`relative grid gap-4 ${cols}`}>
        {/* connector line behind the step badges (desktop only) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-[19px] left-5 right-5 h-px bg-gradient-to-r from-white/20 via-white/10 to-white/5"
        />
        {path.steps.map((s, i) => {
          const StepIcon = s.icon;
          return (
            <li key={s.title} className="relative flex flex-col">
              <div
                aria-hidden="true"
                className={`relative z-10 w-10 h-10 rounded-full border-2 bg-[#0b1120] flex items-center justify-center text-sm font-bold mb-4 ${
                  s.highlight ? tone.badgeHi : tone.badge
                }`}
              >
                {i + 1}
              </div>
              <div
                className={`flex-1 rounded-2xl border p-5 ${s.highlight ? tone.cardHi : tone.card}`}
              >
                <h4
                  className={`text-base font-semibold flex items-center gap-2 ${
                    s.highlight ? tone.text : "text-white"
                  }`}
                >
                  {s.title}
                  <StepIcon size={15} aria-hidden="true" className={s.highlight ? "" : "text-white/40"} />
                </h4>
                <p className="text-sm text-white/55 mt-2 leading-relaxed">{s.desc}</p>
                {s.note && (
                  <p className="text-xs text-white/50 mt-3 pt-3 border-t border-white/10 leading-relaxed">
                    {s.note}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

export default function HomePage() {
  const services: ServiceCardProps[] = [
    {
      title: "Website Design & Application",
      desc: "Generic templates don't capture your brand, and off-the-shelf platforms rarely fit how you actually operate. We build everything from sleek, brand-defining sites to complex full-stack systems — e-commerce, clinic management, custom booking platforms.",
      icon: Monitor,
      href: "/services/web",
    },
    {
      title: "Mobile Application",
      desc: "Building separate iOS and Android apps doubles your cost and your headaches. We build native-quality cross-platform apps from a single clean codebase, tailored exactly to your business rules.",
      icon: Smartphone,
      href: "/services/mobile",
    },
    {
      title: "Custom Software",
      desc: "Off-the-shelf software forces your team into workarounds it was never built for. We build bespoke solutions around your exact bottlenecks — from robust point-of-sale systems to specialized internal tooling.",
      icon: Settings,
      href: "/services/custom",
    },
    {
      title: "Workflow Automation",
      desc: "Stop wasting hours on manual data entry and repetitive operations. We build reliable automation pipelines that connect your tools, extract data from documents, and never lose a transaction.",
      icon: Workflow,
      href: "/services/workflow-automation",
    },
  ];

  // TODO: Replace with real client reviews, emails, and headshots before publishing.
  const testimonials: Testimonial[] = [
    {
      quote:
        "The clinic management system completely streamlined our daily checkout flow. Speed and communication throughout the project were exceptional.",
      author: "Leonardo Medical Services",
      role: "Operations Management",
      rating: 5,
      email: "ops@leonardomedical.example.com",
      avatar: "https://ui-avatars.com/api/?name=Leonardo+Medical&background=1e293b&color=fff",
    },
    {
      quote:
        "They took a highly chaotic legacy internal business logic process and consolidated it into a clean terminal POS app. Maintenance support has been outstanding.",
      author: "Retail Nexus Corp",
      role: "Founder & CEO",
      rating: 5,
      email: "founder@retailnexus.example.com",
      avatar: "https://ui-avatars.com/api/?name=Retail+Nexus&background=1e293b&color=fff",
    },
    {
      quote:
        "Our internal invoice processing used to take a full day every week. Now it happens automatically the moment the email lands.",
      author: "Vanguard Media Group",
      role: "Operations Director",
      rating: 5,
      email: "operations@vanguardmedia.example.com",
      avatar: "https://ui-avatars.com/api/?name=Vanguard+Media&background=1e293b&color=fff",
    },
    {
      quote:
        "Our booking platform went from spreadsheets to a fully automated system in six weeks. No downtime, no drama.",
      author: "Aurora Wellness Spa",
      role: "General Manager",
      rating: 5,
      email: "gm@aurorawellness.example.com",
      avatar: "https://ui-avatars.com/api/?name=Aurora+Wellness&background=1e293b&color=fff",
    },
    {
      quote:
        "The mobile app they built handles both our driver and customer side flawlessly. Support after launch has been quick and thorough.",
      author: "Metro Logistics Co.",
      role: "Head of Operations",
      rating: 4,
      email: "operations@metrologistics.example.com",
      avatar: "https://ui-avatars.com/api/?name=Metro+Logistics&background=1e293b&color=fff",
    },
    {
      quote:
        "We came in with a vague problem and left with a precise technical roadmap. The discovery phase alone was worth the engagement.",
      author: "Bright Path Consulting",
      role: "Managing Partner",
      rating: 5,
      email: "partner@brightpath.example.com",
      avatar: "https://ui-avatars.com/api/?name=Bright+Path&background=1e293b&color=fff",
    },
    {
      quote:
        "Our internal inventory tool used to take two people a full day to reconcile. Now it takes ten minutes.",
      author: "Coastal Hardware Supply",
      role: "Warehouse Director",
      rating: 5,
      email: "warehouse@coastalhardware.example.com",
      avatar: "https://ui-avatars.com/api/?name=Coastal+Hardware&background=1e293b&color=fff",
    },
    {
      quote:
        "They connected our CRM and payment provider so leads stop falling through the cracks. Genuinely changed how our sales team works.",
      author: "Nimbus Fitness Studio",
      role: "Owner",
      rating: 4,
      email: "owner@nimbusfitness.example.com",
      avatar: "https://ui-avatars.com/api/?name=Nimbus+Fitness&background=1e293b&color=fff",
    },
    {
      quote:
        "Communication was constant and honest, even when a milestone slipped. That transparency is rare and appreciated.",
      author: "Harbor Point Realty",
      role: "Broker of Record",
      rating: 5,
      email: "broker@harborpointrealty.example.com",
      avatar: "https://ui-avatars.com/api/?name=Harbor+Point&background=1e293b&color=fff",
    },
    {
      quote:
        "They rebuilt our checkout flow and conversions went up within the first week of launch. Genuinely impressive turnaround.",
      author: "Lumen Skincare Co.",
      role: "E-commerce Lead",
      rating: 5,
      email: "ecommerce@lumenskincare.example.com",
      avatar: "https://ui-avatars.com/api/?name=Lumen+Skincare&background=1e293b&color=fff",
    },
  ];

  const stats = [
    { label: "Years experience", value: "4+" },
    { label: "Projects done", value: "20+" },
    { label: "Happy clients", value: "30+" },
    { label: "Satisfaction rate", value: "100%", accent: true },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
    image: OG_IMAGE,
    description:
      "We build web systems, mobile apps, and business tools. We design each tool to remove problems in your business.",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.desc },
      })),
    },
    review: testimonials.map((t) => ({
      "@type": "Review",
      reviewBody: t.quote,
      author: { "@type": "Organization", name: t.author },
      reviewRating: { "@type": "Rating", ratingValue: String(t.rating), bestRating: "5" },
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1),
      reviewCount: testimonials.length,
      bestRating: "5",
    },
  };

  return (
    <div className="bg-[#0b1120] text-white min-h-screen font-sans antialiased overflow-x-hidden">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        {/* 1. HERO (centered) */}
        <section
          aria-labelledby="hero-heading"
          className="relative flex items-center justify-center pt-36 pb-24 sm:pb-28 bg-gradient-to-b from-[#0b1120] via-[#0f172a] to-[#14183a] overflow-hidden"
        >
          {/* soft accent glow + faded grid, both purely decorative */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(59,130,246,0.16),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_35%,black,transparent)]"
          />

          <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 w-full flex flex-col items-center text-center">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] bg-[var(--accent)]/10 border border-[var(--accent)]/20 px-4 py-1.5 rounded-full">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              We build digital systems
            </p>

            <h1
              id="hero-heading"
              className="mt-7 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] text-balance"
            >
              We Engineer Systems That Solve Real Business Problems.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed text-pretty">
              We build custom web apps, cross-platform mobile apps, and business
              tools. No boilerplate. Every line of code fits your daily
              operations.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto justify-center px-8 py-4 rounded-xl bg-[var(--accent)] text-white font-semibold hover:brightness-110 transition flex items-center gap-2 group shadow-lg shadow-[var(--accent)]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get a Free Quote
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="#services"
                className="w-full sm:w-auto text-center px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Services
              </Link>
            </div>

            <p className="mt-5 text-sm text-white/45 flex items-center gap-2">
              <Check size={14} aria-hidden="true" className="text-emerald-400" />
              Free quote. No commitment.
            </p>

            {/* Stats: valid <dl> (dt -> dd). flex-col-reverse shows the number on top. */}
            <dl className="mt-16 w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-y-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm py-8 sm:divide-x sm:divide-white/10">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse items-center px-4">
                  <dt className="text-xs sm:text-sm text-white/50 mt-1.5">{s.label}</dt>
                  <dd
                    className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                      s.accent ? "text-[var(--accent)]" : "text-white"
                    }`}
                  >
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 2. SERVICES */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="py-24 relative border-t border-white/5 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                Our Main Services
              </h2>
              <p className="text-white/60 text-base sm:text-lg">
                We turn your requirements into strong digital tools. Each tool
                solves a specific business problem.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* 3. HOW WE WORK (redesigned) */}
        <section
          aria-labelledby="workflow-heading"
          className="py-24 bg-gradient-to-b from-[#0b1120] via-[#090d1a] to-[#0b1120] relative border-t border-white/5"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 id="workflow-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                How We Work
              </h2>
              <p className="text-white/60 text-base sm:text-lg text-pretty">
                We use two work processes. Pick the path that matches your
                project. If you are not sure, we help you choose.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {paths.map((p) => (
                <PathRow key={p.id} path={p} />
              ))}
            </div>

            <p className="mt-10 text-center text-sm text-white/55">
              Not sure which path fits?{" "}
              <Link
                href="/contact"
                className="font-semibold text-[color-mix(in_srgb,var(--accent)_100%,white_25%)] hover:text-white underline underline-offset-4 transition-colors"
              >
                Tell us about your project
              </Link>
              . We reply with a clear next step.
            </p>
          </div>
        </section>

        {/* 4. TESTIMONIALS (CSS-only marquee) */}
        <section
          aria-labelledby="testimonials-heading"
          className="py-24 relative border-t border-white/5 overflow-hidden"
        >
          <style>{`
            @keyframes testimonial-scroll {
              from { transform: translateX(0); }
              to { transform: translateX(-50%); }
            }
            .testimonial-track { animation: testimonial-scroll 60s linear infinite; }
            .testimonial-marquee:hover .testimonial-track,
            .testimonial-marquee:focus-within .testimonial-track { animation-play-state: paused; }
            @media (prefers-reduced-motion: reduce) {
              .testimonial-track { animation: none; }
            }
          `}</style>

          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                What Our Clients Say
              </h2>
              <p className="text-white/60 text-base sm:text-lg">
                Read feedback from businesses that use our systems.
              </p>
            </div>
          </div>

          <div
            className="testimonial-marquee relative w-full [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
            aria-label="Client testimonials"
          >
            <div className="testimonial-track flex gap-6 w-max px-6 md:px-8">
              {testimonials.map((t, idx) => (
                <TestimonialCard key={`a-${idx}`} t={t} />
              ))}
              {testimonials.map((t, idx) => (
                <TestimonialCard key={`b-${idx}`} t={t} decorative />
              ))}
            </div>
          </div>
        </section>

        {/* 5. CLOSING CTA */}
        <section
          aria-labelledby="cta-heading"
          className="py-20 relative bg-gradient-to-t from-[#090d1a] via-[#0b1120] to-[#0f172a] border-t border-white/5"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(99,102,241,0.06),transparent_45%)]"
          />
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center space-y-6">
            <h2 id="cta-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Ready to Improve Your Business Systems?
            </h2>
            <p className="text-white/60 max-w-xl text-sm sm:text-base leading-relaxed">
              Let&apos;s find your workflow problems together. Book a
              consultation with our engineers. We give you a full project plan
              for free.
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-[var(--accent)] text-white font-semibold hover:brightness-110 transition flex items-center gap-2 shadow-xl shadow-[var(--accent)]/10 group text-sm sm:text-base"
              >
                Start Project Analysis
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}