"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f6fb] text-[#0F0F10]">
      <SiteHeader />

      <main className="space-y-32 pb-24 pt-16 md:space-y-40 md:pt-24">
        {/* Hero */}
        <section className="container-page grid gap-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
          <div className="space-y-8">
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-3 py-1 text-xs font-medium text-black/60 backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F7CFF]" />
              Intelligent Systems for Digital Growth
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.5, delay: 0.05 }}
              className="space-y-6"
            >
              <h1 className="text-balance text-3xl font-semibold tracking-tight text-[#0F0F10] sm:text-4xl md:text-5xl lg:text-6xl">
                Building Intelligent Digital Systems for Modern Businesses
              </h1>
              <p className="max-w-xl text-pretty text-sm leading-relaxed text-black/70 sm:text-base">
                Adivyon Digital helps brands grow with AI automation, performance
                marketing, and intelligent digital infrastructure—designed as
                complete growth systems, not isolated campaigns.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              variants={fadeUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-white gradient-pill shadow-md shadow-blue-500/20 transition-transform hover:-translate-y-0.5"
              >
                Start a Project
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-2.5 text-sm font-medium text-[#0F0F10] transition-colors hover:border-black/30"
              >
                Book Strategy Call
              </a>
              <div className="flex flex-col gap-1 text-xs text-black/60 sm:ml-4 sm:text-[0.7rem]">
                <span>AI automation · Performance marketing</span>
                <span>Lead systems · Digital platforms</span>
              </div>
            </motion.div>
          </div>

          {/* Hero visual */}
          <motion.div
            className="relative h-[320px] overflow-hidden rounded-3xl border border-black/5 bg-linear-to-br from-white via-[#f4f5ff] to-[#e6e9ff] p-6 shadow-[0_24px_80px_rgba(15,15,16,0.12)] md:h-[380px]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="absolute -left-10 -top-16 h-40 w-40 rounded-full bg-[#7B61FF]/30 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#4F7CFF]/30 blur-3xl" />

            <div className="relative flex h-full flex-col justify-between">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-black/40">
                  Adivyon Intelligence Layer
                </p>
                <p className="max-w-xs text-xs text-black/65">
                  A unified view of marketing performance, automation flows, and
                  growth signals—designed for real-time decisions.
                </p>
              </div>

              <div className="grid gap-3 text-xs md:grid-cols-3">
                <div className="rounded-2xl bg-white/80 p-3 shadow-sm shadow-black/5">
                  <p className="text-[0.65rem] text-black/50">Qualified Leads</p>
                  <p className="mt-2 text-lg font-semibold">+184%</p>
                  <p className="mt-1 text-[0.65rem] text-emerald-600">
                    90-day rolling window
                  </p>
                </div>
                <div className="rounded-2xl bg-white/80 p-3 shadow-sm shadow-black/5">
                  <p className="text-[0.65rem] text-black/50">Ad Spend ROI</p>
                  <p className="mt-2 text-lg font-semibold">4.1x</p>
                  <p className="mt-1 text-[0.65rem] text-[#4F7CFF]">
                    Multi-channel attribution
                  </p>
                </div>
                <div className="rounded-2xl bg-white/80 p-3 shadow-sm shadow-black/5">
                  <p className="text-[0.65rem] text-black/50">Automation Load</p>
                  <p className="mt-2 text-lg font-semibold">73%</p>
                  <p className="mt-1 text-[0.65rem] text-black/50">
                    Processes handled by AI agents
                  </p>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between rounded-2xl border border-dashed border-[#4F7CFF]/30 bg-white/70 p-3 text-[0.7rem] text-black/60">
                <span>Real-time marketing intelligence, accessible via client portal.</span>
                <span className="rounded-full bg-[#4F7CFF]/10 px-3 py-1 text-[0.65rem] font-medium text-[#4F7CFF]">
                  Client Dashboard
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About */}
        <section
          id="about"
          className="container-page grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        >
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-black/40">
              About
            </h2>
            <h3 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
              Engineering the Future of Digital Growth
            </h3>
            <p className="text-sm leading-relaxed text-black/70 md:text-[0.95rem]">
              Adivyon Digital builds complete digital growth ecosystems—integrated
              systems combining AI automation, performance marketing, lead
              generation infrastructure, and analytics.{" "}
              <span className="text-black">
                Not campaigns in isolation, but enduring growth platforms.
              </span>
            </p>
            <p className="text-sm leading-relaxed text-black/65 md:text-[0.95rem]">
              We partner with teams that think in systems: revenue operations,
              marketing leadership, and founders who expect clarity in the data,
              confidence in execution, and compounding gains over time.
            </p>
          </div>
          <div className="grid gap-3 text-xs md:grid-cols-2">
            {[
              { label: "Core Capability", value: "AI Automation Systems" },
              { label: "Focus", value: "Performance Marketing & Lead Systems" },
              { label: "View", value: "Full-Funnel, Data-Linked Ecosystems" },
              { label: "Engagements", value: "Strategy, Build, Operate" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-black/5 bg-white/80 p-4"
              >
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-black/45">
                  {item.label}
                </p>
                <p className="mt-2 text-[0.85rem] font-medium text-[#0F0F10]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="container-page space-y-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-black/40">
                Services
              </h2>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                Intelligent systems, built end-to-end.
              </h3>
            </div>
            <p className="max-w-md text-sm text-black/65">
              Each engagement is architected as a system: data structure,
              automation logic, acquisition engines, and reporting—coordinated.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "AI Automation Systems",
                body: "Design and deploy automation that handles lead routing, qualification, follow-ups, and reporting with human-level context.",
              },
              {
                title: "Performance Marketing",
                body: "Performance-driven media buying with rigorous testing, structured experimentation, and transparent attribution.",
              },
              {
                title: "Lead Generation Systems",
                body: "Always-on acquisition machines that combine demand capture, outbound systems, and conversion optimization.",
              },
              {
                title: "Digital Platform Development",
                body: "Websites, landing systems, and digital experiences engineered to convert and integrate with your revenue stack.",
              },
              {
                title: "Marketing Data & Analytics",
                body: "Connected data models, clean dashboards, and executive-ready reporting inside a secure client portal.",
              },
              {
                title: "Advisory & System Audits",
                body: "Strategic oversight and audits of your current ecosystem with clear upgrade paths and implementation plans.",
              },
            ].map((service) => (
              <motion.div
                key={service.title}
                className="group flex flex-col justify-between rounded-2xl border border-black/5 bg-white/80 p-5 text-sm shadow-sm shadow-black/5 transition-transform hover:-translate-y-1 hover:border-[#4F7CFF]/50 hover:shadow-lg hover:shadow-blue-500/10"
                whileHover={{ y: -4 }}
              >
                <div>
                  <h4 className="text-[0.98rem] font-semibold text-[#0F0F10]">
                    {service.title}
                  </h4>
                  <p className="mt-3 text-[0.86rem] leading-relaxed text-black/70">
                    {service.body}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center text-[0.75rem] font-medium text-[#4F7CFF]">
                  Learn more
                  <span className="ml-1 text-xs">↗</span>
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="container-page space-y-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-black/40">
                Process
              </h2>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                A four-stage operating system for growth.
              </h3>
            </div>
            <p className="max-w-md text-sm text-black/65">
              Clear structure from strategy to optimization, with visibility at each
              stage through the client portal.
            </p>
          </div>

          <ol className="grid gap-4 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Strategy",
                body: "Define growth model, channels, benchmarks, and measurement framework.",
              },
              {
                step: "02",
                title: "System Design",
                body: "Architect the automation, data, and acquisition systems as one ecosystem.",
              },
              {
                step: "03",
                title: "Automation Deployment",
                body: "Implement flows, campaigns, and platform components with controlled rollouts.",
              },
              {
                step: "04",
                title: "Growth Optimization",
                body: "Continuous experimentation, performance reviews, and compounding improvements.",
              },
            ].map((stage) => (
              <li
                key={stage.step}
                className="relative flex flex-col gap-2 rounded-2xl border border-black/5 bg-white/80 p-5 text-sm"
              >
                <span className="text-[0.7rem] font-mono uppercase tracking-[0.22em] text-black/40">
                  {stage.step}
                </span>
                <h4 className="text-[0.98rem] font-semibold text-[#0F0F10]">
                  {stage.title}
                </h4>
                <p className="text-[0.86rem] leading-relaxed text-black/70">
                  {stage.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Results */}
        <section id="results" className="container-page space-y-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-black/40">
                Results
              </h2>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                Quantifiable outcomes, not vanity metrics.
              </h3>
            </div>
            <p className="max-w-md text-sm text-black/65">
              Real numbers from systems where lead quality, efficiency, and ROI are
              measured together.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  label: "Increase in qualified leads",
                  value: "3x",
                  note: "Within 6 months of system deployment.",
                },
                {
                  label: "Advertising ROI",
                  value: "4x",
                  note: "Cross-channel, post attribution clean-up.",
                },
                {
                  label: "Manual ops reduced",
                  value: "60%",
                  note: "Through automation of lead workflows.",
                },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col justify-between rounded-2xl border border-black/5 bg-white/80 p-4 text-sm"
                >
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-black/45">
                    {metric.label}
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-[#0F0F10]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[0.75rem] text-black/60">{metric.note}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4 rounded-2xl border border-[#4F7CFF]/30 bg-linear-to-br from-white via-[#f7f7ff] to-[#e6ebff] p-5 text-sm">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#4F7CFF]">
                Case Study Excerpt
              </p>
              <p className="text-[0.9rem] leading-relaxed text-black/75">
                For a B2B services client, we rebuilt the acquisition system with
                unified tracking, automated qualification, and integrated reporting.
                Within 90 days,{" "}
                <span className="font-semibold text-[#0F0F10]">
                  lead volume scaled 3x
                </span>{" "}
                while{" "}
                <span className="font-semibold text-[#0F0F10]">
                  cost per qualified opportunity dropped 41%.
                </span>
              </p>
              <p className="text-[0.8rem] text-black/60">
                All performance surfaced inside a dedicated Adivyon client portal,
                accessible to both marketing and leadership teams.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section
          id="contact"
          className="container-page overflow-hidden rounded-3xl border border-black/5 bg-[#0F0F10] px-6 py-10 text-white md:px-10"
        >
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                Next Step
              </p>
              <h3 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
                Ready to build a smarter marketing system?
              </h3>
              <p className="max-w-md text-sm text-white/70">
                Share where you are today and where you need to go. We&apos;ll map
                the system, not just a campaign.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:hello@adivyon.com?subject=Start%20a%20Project"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#0F0F10] shadow-sm shadow-white/10 transition-transform hover:-translate-y-0.5"
                >
                  Start Your Project
                </a>
                <a
                  href="mailto:hello@adivyon.com?subject=Strategy%20Call"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-white hover:text-white"
                >
                  Book Strategy Call
                </a>
              </div>
            </div>
            <div className="space-y-4 text-xs text-white/70">
              <p className="text-[0.7rem] uppercase tracking-[0.18em] text-white/40">
                Typical engagements
              </p>
              <ul className="space-y-2">
                <li>• System audit and growth architecture</li>
                <li>• Net-new acquisition and lead systems</li>
                <li>• Migration into an intelligent growth platform</li>
              </ul>
              <p className="mt-4 text-[0.7rem] uppercase tracking-[0.18em] text-white/40">
                Contact
              </p>
              <p>hello@adivyon.com</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-black/5 bg-white py-8">
          <div className="container-page flex flex-col gap-4 text-xs text-black/55 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#0F0F10]">Adivyon Digital</p>
              <p>Adivyon Digital — Intelligent Systems for Digital Growth</p>
            </div>
            <div className="flex flex-wrap gap-4 md:items-center">
              <a href="#services" className="hover:text-black">
                Services
              </a>
              <a href="#process" className="hover:text-black">
                Process
              </a>
              <a href="#results" className="hover:text-black">
                Case Studies
              </a>
              <a href="/login" className="hover:text-black">
                Client Login
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
