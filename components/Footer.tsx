"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle as Twitter, Briefcase as Linkedin, Code2 as Github, Sparkles, Mail, MapPin, Phone } from 'lucide-react';
import { footerSections, socialLinks } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const iconMap: Record<string, React.ReactNode> = {
  Twitter: <Twitter className="w-4 h-4" />,
  Linkedin: <Linkedin className="w-4 h-4" />,
  Github: <Github className="w-4 h-4" />,
};

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="relative bg-[#0A0A14] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-purple-600/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top section */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12"
        >
          {/* Brand column */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="lg:col-span-2"
          >
            <a href="#hero" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C3AE8] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white">Datics</span>
                <span className="bg-gradient-to-r from-[#8B5CF6] to-[#6C3AE8] bg-clip-text text-transparent">
                  {" "}AI
                </span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Building the future of software with AI-powered development. We turn ambitious ideas into world-class digital products.
            </p>

            {/* Contact info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Mail className="w-3.5 h-3.5 text-purple-400" />
                <span>hello@datics.ai</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Phone className="w-3.5 h-3.5 text-purple-400" />
                <span>+1 (555) 000-0000</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                <span>San Francisco, CA & London, UK</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-purple-500/50 transition-all duration-200"
                  whileHover={shouldReduceMotion ? {} : { scale: 1.1, y: -2 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                >
                  {iconMap[social.icon]}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <motion.div
              key={section.title}
              variants={shouldReduceMotion ? {} : fadeInUp}
            >
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/40 text-sm hover:text-white/80 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              © {new Date().getFullYear()} Datics AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/30 text-sm hover:text-white/60 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/30 text-sm hover:text-white/60 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/30 text-sm hover:text-white/60 transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}