"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Zap,
  BarChart3,
  Users,
  Shield,
  ArrowRight,
  Check,
  Star,
  FolderKanban,
  Bell,
  Layers,
} from "lucide-react";
import Button from "@/components/ui/Button";

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: FolderKanban,
    title: "Project Boards",
    description:
      "Visualize work with beautiful Kanban boards and list views. Drag, drop, and prioritize with ease.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Real-time dashboards and charts to understand team velocity, bottlenecks, and progress at a glance.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Assign tasks, mention teammates, and centralize discussions in one beautiful workspace.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description:
      "Stay in the loop with intelligent notifications that surface what matters most, when it matters.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II compliance, SSO, audit logs, and granular permission controls for peace of mind.",
  },
  {
    icon: Layers,
    title: "Integrations",
    description:
      "Connect with GitHub, Slack, Figma, and 100+ tools. Your workflow, your way.",
  },
];

const testimonials = [
  {
    quote:
      "Flowspace replaced three tools for us. Our sprint velocity went up 40% in the first month.",
    name: "Sarah Chen",
    role: "CTO at Axiom Labs",
    avatar: "SC",
  },
  {
    quote:
      "The cleanest, most intuitive project management tool we've ever used. The team adopted it in a day.",
    name: "Marcus Johnson",
    role: "Head of Product at Orbit",
    avatar: "MJ",
  },
  {
    quote:
      "Finally a SaaS product that actually looks and feels like 2024. We use it every single day.",
    name: "Priya Sharma",
    role: "Engineering Manager at NovaPay",
    avatar: "PS",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for individuals and small projects.",
    features: ["Up to 3 projects", "Basic analytics", "2 team members", "Community support"],
    cta: "Get started free",
    href: "/register",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "Everything you need to scale your team.",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Unlimited team members",
      "Priority support",
      "Custom workflows",
      "API access",
    ],
    cta: "Start free trial",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    description: "Security, compliance, and control at scale.",
    features: [
      "Everything in Pro",
      "SSO / SAML",
      "Audit logs",
      "Custom contracts",
      "SLA guarantee",
      "Dedicated onboarding",
    ],
    cta: "Contact sales",
    href: "#",
    highlighted: false,
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// ─── Sections ─────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300 mb-8">
            <Zap className="h-3.5 w-3.5" />
            <span>Now in public beta — free to start</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance leading-[1.1]"
        >
          <span className="gradient-text">Build, ship, and grow</span>
          <br />
          <span className="text-white">together.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed text-balance"
        >
          Flowspace is the all-in-one project management platform that helps modern teams
          collaborate effortlessly, track progress in real time, and ship great products faster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/register">
            <Button size="lg" className="gap-2 shadow-lg shadow-indigo-500/20 px-8">
              Get started free <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="lg" className="px-8">
              Sign in
            </Button>
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-4 text-sm text-zinc-500"
        >
          No credit card required · Free plan available · 14-day Pro trial
        </motion.p>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <div className="flex -space-x-2">
            {["FF", "AM", "JK", "PL", "SR"].map((initials, i) => (
              <div
                key={i}
                className="h-9 w-9 rounded-full border-2 border-zinc-950 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white"
              >
                {initials}
              </div>
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-sm font-semibold text-white">4.9/5</span>
            </div>
            <p className="text-sm text-zinc-500">from 2,000+ teams worldwide</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-3"
          >
            Everything you need
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white text-balance"
          >
            Built for the way teams work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            Every feature is designed around real workflows — not feature checklists.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={item}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                <Icon className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white"
          >
            Loved by teams that build fast
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, role, avatar }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                  {avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{name}</p>
                  <p className="text-xs text-zinc-500">{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-3"
          >
            Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-zinc-400"
          >
            No hidden fees. No surprises. Cancel anytime.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map(({ name, price, period, description, features, cta, href, highlighted }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 ${
                highlighted
                  ? "bg-indigo-600 border border-indigo-500"
                  : "bg-zinc-900 border border-zinc-800"
              }`}
            >
              {highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-white text-indigo-600 text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className={`text-base font-semibold mb-1 ${highlighted ? "text-white" : "text-white"}`}>
                  {name}
                </h3>
                <p className={`text-sm mb-4 ${highlighted ? "text-indigo-200" : "text-zinc-400"}`}>
                  {description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{price}</span>
                  <span className={`text-sm ${highlighted ? "text-indigo-200" : "text-zinc-500"}`}>/{period}</span>
                </div>
              </div>
              <ul className="flex flex-col gap-3 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm">
                    <Check className={`h-4 w-4 flex-shrink-0 ${highlighted ? "text-white" : "text-indigo-400"}`} />
                    <span className={highlighted ? "text-indigo-100" : "text-zinc-300"}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href={href}>
                <Button
                  variant={highlighted ? "secondary" : "outline"}
                  className="w-full"
                >
                  {cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to build with flow?
            </h2>
            <p className="text-indigo-200 text-lg mb-10 max-w-xl mx-auto">
              Join thousands of teams using Flowspace to move faster and deliver more.
            </p>
            <Link href="/register">
              <Button variant="secondary" size="lg" className="px-10 gap-2">
                Start for free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <CTA />
    </>
  );
}
