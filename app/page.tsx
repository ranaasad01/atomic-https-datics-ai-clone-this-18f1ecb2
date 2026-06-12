"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight, Check, Star, Layout, Activity, Upload, ChevronDown, ChevronRight, Mail, Calendar } from 'lucide-react';
import {
  stats,
  services,
  processSteps,
  caseStudies,
  testimonials,
  techStack,
  pricingPlans,
  faqItems,
} from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  staggerContainer,
  staggerContainerFast,
  popIn,
} from "@/lib/motion";
import { useState } from "react";

// ─── Icon map ────────────────────────────────────────────────────────────────
const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-6 h-6" />,
  Layout: <Layout className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Star: <Star className="w-6 h-6" />,
  Upload: <Upload className="w-6 h-6" />,
  Check: <Check className="w-6 h-6" />,
};

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activePricing, setActivePricing] = useState<"monthly" | "annual">("monthly");

  const mv = (variants: object) => (shouldReduceMotion ? {} : variants);

  return (
    <main className="bg-[#0F0F1A] text-white overflow-x-hidden">
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24 pb-16 overflow-hidden"
      >
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-700/20 blur-[120px] rounded-full" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-indigo-600/15 blur-[100px] rounded-full" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] bg-violet-600/15 blur-[100px] rounded-full" />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <motion.div
          variants={mv(staggerContainer)}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={mv(fadeInUp)} className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Software Development
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={mv(fadeInUp)}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-6"
          >
            <span className="text-white">We Build</span>
            <br />
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#6C3AE8] bg-clip-text text-transparent">
              Intelligent
            </span>
            <br />
            <span className="text-white">Software</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={mv(fadeInUp)}
            className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Datics AI is a full-stack product studio that fuses cutting-edge AI with
            world-class engineering to ship products your users love — faster than you
            thought possible.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={mv(fadeInUp)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#6C3AE8] to-[#8B5CF6] text-white font-semibold text-base shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
              whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            >
              Start Your Project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.a>
            <motion.a
              href="#case-studies"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("case-studies")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-base hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            >
              View Our Work
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={mv(staggerContainerFast)}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {(stats ?? []).map((stat) => (
              <motion.div
                key={stat.label}
                variants={mv(scaleIn)}
                className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <span className="text-3xl font-extrabold bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-white/50 text-sm mt-1 text-center">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-white/30" />
        </motion.div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────────────────── */}
      <section id="services" className="relative py-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-[500px] h-[400px] bg-purple-700/10 blur-[120px] rounded-full -translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.span
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium mb-4"
            >
              What We Do
            </motion.span>
            <motion.h2
              variants={mv(fadeInUp)}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
            >
              Services Built for{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Scale
              </span>
            </motion.h2>
            <motion.p
              variants={mv(fadeInUp)}
              className="text-white/50 text-lg max-w-2xl mx-auto"
            >
              From AI strategy to production deployment, we cover every layer of the
              modern software stack.
            </motion.p>
          </motion.div>

          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(services ?? []).map((service) => (
              <motion.div
                key={service.id}
                variants={mv(fadeInUp)}
                whileHover={shouldReduceMotion ? {} : { y: -6, scale: 1.02 }}
                className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 hover:bg-white/[0.06] transition-all duration-300 cursor-default"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/0 to-purple-600/0 group-hover:from-purple-600/5 group-hover:to-indigo-600/5 transition-all duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6C3AE8]/20 to-[#8B5CF6]/20 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:from-[#6C3AE8]/30 group-hover:to-[#8B5CF6]/30 transition-all duration-300">
                    {iconMap[service.icon] ?? <Sparkles className="w-6 h-6" />}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(service.tags ?? []).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── PROCESS ──────────────────────────────────────────────────────── */}
      <section id="process" className="relative py-24 px-4 bg-[#0A0A14]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-0 w-[500px] h-[400px] bg-indigo-700/10 blur-[120px] rounded-full -translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.span
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium mb-4"
            >
              How We Work
            </motion.span>
            <motion.h2
              variants={mv(fadeInUp)}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
            >
              Our{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Proven Process
              </span>
            </motion.h2>
            <motion.p
              variants={mv(fadeInUp)}
              className="text-white/50 text-lg max-w-2xl mx-auto"
            >
              A transparent, collaborative workflow that keeps you in control from
              first call to final launch.
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

            <motion.div
              variants={mv(staggerContainer)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
            >
              {(processSteps ?? []).map((step) => (
                <motion.div
                  key={step.step}
                  variants={mv(fadeInUp)}
                  whileHover={shouldReduceMotion ? {} : { y: -4 }}
                  className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C3AE8] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-sm mb-4 shadow-lg shadow-purple-500/30 relative z-10">
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CASE STUDIES ─────────────────────────────────────────────────── */}
      <section id="case-studies" className="relative py-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-purple-700/10 blur-[120px] rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.span
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium mb-4"
            >
              Our Work
            </motion.span>
            <motion.h2
              variants={mv(fadeInUp)}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
            >
              Case{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Studies
              </span>
            </motion.h2>
            <motion.p
              variants={mv(fadeInUp)}
              className="text-white/50 text-lg max-w-2xl mx-auto"
            >
              Real results for real businesses. Here's a snapshot of what we've shipped.
            </motion.p>
          </motion.div>

          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(caseStudies ?? []).map((cs) => (
              <motion.div
                key={cs.id ?? cs.title}
                variants={mv(fadeInUp)}
                whileHover={shouldReduceMotion ? {} : { y: -6 }}
                className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-900/40 to-indigo-900/40">
                  {cs.image ? (
                    <img
                      src={cs.image}
                      alt={cs.title ?? "Case study"}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sparkles className="w-12 h-12 text-purple-400/40" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F1A] via-transparent to-transparent" />
                  {cs.category && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-medium backdrop-blur-sm">
                      {cs.category}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">{cs.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">
                    {cs.description}
                  </p>
                  {(cs.metrics ?? []).length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {(cs.metrics ?? []).map((metric: string, i: number) => (
                        <span
                          key={i}
                          className="flex items-center gap-1.5 text-xs text-green-400 font-medium"
                        >
                          <Check className="w-3 h-3" />
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── TECH STACK ───────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 bg-[#0A0A14] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={mv(fadeInUp)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <p className="text-white/30 text-sm font-medium uppercase tracking-widest mb-2">
              Technologies We Master
            </p>
            <h2 className="text-2xl font-bold text-white/70">
              Built with the best tools in the industry
            </h2>
          </motion.div>

          <motion.div
            variants={mv(staggerContainerFast)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-wrap justify-center gap-3"
          >
            {(techStack ?? []).map((tech) => (
              <motion.div
                key={tech.name ?? tech.label}
                variants={mv(scaleIn)}
                whileHover={shouldReduceMotion ? {} : { scale: 1.08, y: -3 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.07] transition-all duration-200 cursor-default"
              >
                {tech.icon && (
                  <span className="text-lg">{tech.icon}</span>
                )}
                <span className="text-white/70 text-sm font-medium">
                  {tech.name ?? tech.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-700/10 blur-[120px] rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.span
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium mb-4"
            >
              Social Proof
            </motion.span>
            <motion.h2
              variants={mv(fadeInUp)}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
            >
              Loved by{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Founders & CTOs
              </span>
            </motion.h2>
            <motion.p
              variants={mv(fadeInUp)}
              className="text-white/50 text-lg max-w-2xl mx-auto"
            >
              Don't take our word for it — hear from the teams we've helped ship.
            </motion.p>
          </motion.div>

          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(testimonials ?? []).map((t, i) => (
              <motion.div
                key={i}
                variants={mv(fadeInUp)}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
                className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                  "{t.quote ?? t.text ?? t.content ?? ""}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C3AE8] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {(t.author ?? t.name ?? "?").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {t.author ?? t.name ?? ""}
                    </p>
                    <p className="text-white/40 text-xs">
                      {t.role ?? t.title ?? ""}{t.company ? `, ${t.company}` : ""}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── PRICING ──────────────────────────────────────────────────────── */}
      <section id="pricing" className="relative py-24 px-4 bg-[#0A0A14]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-purple-700/10 blur-[120px] rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.span
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium mb-4"
            >
              Transparent Pricing
            </motion.span>
            <motion.h2
              variants={mv(fadeInUp)}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
            >
              Simple,{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Honest Pricing
              </span>
            </motion.h2>
            <motion.p
              variants={mv(fadeInUp)}
              className="text-white/50 text-lg max-w-2xl mx-auto mb-8"
            >
              No hidden fees, no surprises. Pick the plan that fits your stage.
            </motion.p>

            {/* Toggle */}
            <motion.div
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10"
            >
              {(["monthly", "annual"] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setActivePricing(period)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activePricing === period
                      ? "bg-gradient-to-r from-[#6C3AE8] to-[#8B5CF6] text-white shadow-lg shadow-purple-500/20"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  {period === "monthly" ? "Monthly" : "Annual"}
                  {period === "annual" && (
                    <span className="ml-1.5 text-xs text-green-400 font-semibold">
                      -20%
                    </span>
                  )}
                </button>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(pricingPlans ?? []).map((plan) => {
              const isPopular = plan.popular ?? plan.highlighted ?? false;
              const price =
                activePricing === "annual"
                  ? plan.annualPrice ?? plan.price
                  : plan.price ?? plan.monthlyPrice;
              return (
                <motion.div
                  key={plan.name}
                  variants={mv(fadeInUp)}
                  whileHover={shouldReduceMotion ? {} : { y: -6 }}
                  className={`relative p-6 rounded-2xl border transition-all duration-300 ${
                    isPopular
                      ? "bg-gradient-to-b from-purple-900/30 to-indigo-900/20 border-purple-500/50 shadow-xl shadow-purple-500/10"
                      : "bg-white/[0.03] border-white/10 hover:border-purple-500/30"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-1 rounded-full bg-gradient-to-r from-[#6C3AE8] to-[#8B5CF6] text-white text-xs font-bold shadow-lg shadow-purple-500/30">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-white/50 text-sm">{plan.description}</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-extrabold text-white">
                        {typeof price === "number" ? `$${price.toLocaleString()}` : price ?? "Custom"}
                      </span>
                      {price && typeof price !== "string" && (
                        <span className="text-white/40 text-sm mb-1.5">/mo</span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {(plan.features ?? []).map((feature: string, fi: number) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm text-white/70">
                        <Check className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      isPopular
                        ? "bg-gradient-to-r from-[#6C3AE8] to-[#8B5CF6] text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50"
                        : "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20"
                    }`}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                  >
                    Get Started
                  </motion.a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────────────────── */}
      <section id="faq" className="relative py-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-indigo-700/10 blur-[120px] rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.span
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium mb-4"
            >
              FAQ
            </motion.span>
            <motion.h2
              variants={mv(fadeInUp)}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
            >
              Common{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Questions
              </span>
            </motion.h2>
            <motion.p
              variants={mv(fadeInUp)}
              className="text-white/50 text-lg"
            >
              Everything you need to know before we start building together.
            </motion.p>
          </motion.div>

          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-3"
          >
            {(faqItems ?? []).map((item, i) => (
              <motion.div
                key={i}
                variants={mv(fadeInUp)}
                className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden hover:border-purple-500/30 transition-colors duration-200"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-white font-semibold text-sm pr-4">
                    {item.question}
                  </span>
                  <motion.div
                    animate={shouldReduceMotion ? {} : { rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-purple-400" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }
                  }
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-white/50 text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT / CTA ────────────────────────────────────────────────── */}
      <section id="contact" className="relative py-24 px-4 bg-[#0A0A14]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-700/15 blur-[120px] rounded-full" />
        </div>
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            variants={mv(staggerContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <motion.span
              variants={mv(fadeInUp)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium mb-4"
            >
              Let's Talk
            </motion.span>
            <motion.h2
              variants={mv(fadeInUp)}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
            >
              Ready to Build{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Something Great?
              </span>
            </motion.h2>
            <motion.p
              variants={mv(fadeInUp)}
              className="text-white/50 text-lg max-w-xl mx-auto"
            >
              Tell us about your project and we'll get back to you within 24 hours with
              a tailored proposal.
            </motion.p>
          </motion.div>

          <motion.form
            variants={mv(fadeInUp)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            onSubmit={(e) => e.preventDefault()}
            className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Jane Smith"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.07] transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">
                  Work Email
                </label>
                <input
                  type="email"
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.07] transition-all duration-200"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-white/60 text-sm font-medium mb-2">
                Company / Project Name
              </label>
              <input
                type="text"
                placeholder="Acme Corp"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.07] transition-all duration-200"
              />
            </div>

            <div className="mb-5">
              <label className="block text-white/60 text-sm font-medium mb-2">
                What are you building?
              </label>
              <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm focus:outline-none focus:border-purple-500/50 transition-all duration-200 appearance-none">
                <option value="" className="bg-[#0F0F1A]">Select a service…</option>
                <option value="ai" className="bg-[#0F0F1A]">AI & ML Development</option>
                <option value="web" className="bg-[#0F0F1A]">Web Application</option>
                <option value="mobile" className="bg-[#0F0F1A]">Mobile App</option>
                <option value="design" className="bg-[#0F0F1A]">UI/UX Design</option>
                <option value="cloud" className="bg-[#0F0F1A]">Cloud & DevOps</option>
                <option value="other" className="bg-[#0F0F1A]">Other</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-white/60 text-sm font-medium mb-2">
                Tell us more
              </label>
              <textarea
                rows={4}
                placeholder="Describe your project, goals, and timeline…"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.07] transition-all duration-200 resize-none"
              />
            </div>

            <motion.button
              type="submit"
              className="group w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-[#6C3AE8] to-[#8B5CF6] text-white font-semibold text-base shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            >
              <Mail className="w-4 h-4" />
              Send Message
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>

            <p className="text-center text-white/30 text-xs mt-4">
              We typically respond within 24 hours. No spam, ever.
            </p>
          </motion.form>

          {/* Quick contact options */}
          <motion.div
            variants={mv(staggerContainerFast)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
          >
            <motion.a
              variants={mv(fadeInUp)}
              href="mailto:hello@datics.ai"
              className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.06] transition-all duration-200 group"
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Email Us</p>
                <p className="text-white/40 text-xs">hello@datics.ai</p>
              </div>
              <ChevronRight className="w-4 h-4 text-white/20 ml-auto group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-200" />
            </motion.a>

            <motion.a
              variants={mv(fadeInUp)}
              href="#contact"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.06] transition-all duration-200 group"
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Book a Call</p>
                <p className="text-white/40 text-xs">30-min discovery session</p>
              </div>
              <ChevronRight className="w-4 h-4 text-white/20 ml-auto group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-200" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}