"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { ActionLink } from "@/components/ui/action-link";
import { PageShell } from "@/components/ui/page-shell";
import { SectionLabel } from "@/components/ui/section-label";
import { SiteHeader } from "@/components/ui/site-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { demoRun, getDemoMemoPath } from "@/lib/demo-run";
import { landingSignals, pillars } from "@/lib/landing-content";
import { fadeUpTransition } from "@/lib/motion";

export function LandingPage() {
  return (
    <PageShell backgroundClassName="bg-[radial-gradient(circle_at_top,rgba(214,178,92,0.12),transparent_35%),radial-gradient(circle_at_75%_15%,rgba(130,164,255,0.1),transparent_22%),linear-gradient(180deg,rgba(10,12,17,0.3),rgba(10,12,17,0.9))]" className="pb-24">
      <motion.div
        {...fadeUpTransition()}
      >
        <SiteHeader
          eyebrow="Agent Observatory"
          title=""
          description="Human-guided strategic intelligence with visible evidence, disagreement, and final judgment."
          actions={
            <ActionLink href="/investigation/new" className="text-white/80">
              Start investigation
              <ArrowRight className="size-4" />
            </ActionLink>
          }
          className="border-b-0 pb-0"
        />
      </motion.div>

      <section className="relative mx-auto grid max-w-7xl gap-14 py-18 lg:grid-cols-[minmax(0,1.2fr)_420px] lg:items-end lg:gap-10">
        <motion.div
          {...fadeUpTransition(0.08)}
          className="max-w-4xl"
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-[var(--color-muted)]">
            <Sparkles className="size-3.5 text-[var(--color-accent)]" />
            Strategy memo workflow
          </p>
          <h1 className="max-w-4xl font-display text-6xl leading-[0.94] tracking-[-0.03em] text-white sm:text-7xl lg:text-[6.6rem]">
            Strategic clarity, shaped by AI, authored by human judgment.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
            A cinematic workspace where specialist agents investigate a high-stakes question, expose the
            evidence beneath their recommendation, and pause for human direction before the final memo is written.
          </p>
        </motion.div>

        <motion.aside
          {...fadeUpTransition(0.16)}
        >
          <SurfaceCard className="relative overflow-hidden rounded-[2rem] border-white/12 bg-[linear-gradient(180deg,rgba(18,20,28,0.96),rgba(12,14,20,0.92))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(214,178,92,0.75),transparent)]" />
            <SectionLabel className="text-xs">Preview artifact</SectionLabel>
            <h2 className="mt-4 font-display text-3xl leading-tight text-white">{demoRun.memoPreview.title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/58">{demoRun.memoPreview.summary}</p>

            <div className="mt-8 space-y-3">
              {demoRun.memoSections.map((section) => (
                <div
                  key={section.title}
                  className="flex items-center justify-between border-b border-white/8 py-2 text-sm text-white/64"
                >
                  <span>{section.title}</span>
                  <span className="text-[var(--color-accent)]">Ready</span>
                </div>
              ))}
            </div>

            <ActionLink href={getDemoMemoPath(demoRun)} variant="ghost" className="mt-6 px-0 py-0 text-white/76">
              Preview final memo
              <ArrowRight className="size-4" />
            </ActionLink>
          </SurfaceCard>
        </motion.aside>
      </section>

      <motion.section
        className="relative mx-auto grid max-w-7xl gap-4 border-y border-white/8 py-6 md:grid-cols-3"
        {...fadeUpTransition(0.22)}
      >
        {landingSignals.map((signal) => (
          <SurfaceCard key={signal.label} className="rounded-2xl border-white/8 bg-white/[0.03] px-5 py-5">
            <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--color-muted)]">{signal.label}</p>
            <p className="mt-3 text-lg text-white/82">{signal.value}</p>
          </SurfaceCard>
        ))}
      </motion.section>

      <section className="relative mx-auto grid max-w-7xl gap-12 py-18 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          {...fadeUpTransition(0.28)}
        >
          <p className="text-[0.7rem] uppercase tracking-[0.3em] text-[var(--color-muted)]">Philosophy</p>
          <h2 className="mt-5 max-w-xl font-display text-5xl leading-tight tracking-[-0.03em] text-white">
            AI should widen perception, not flatten authorship.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/62">
            Agent Observatory is built around a simple rule: the machine can accelerate analysis, but the human
            remains the instrument of taste, strategy, and consequence.
          </p>
        </motion.div>

        <motion.div
          {...fadeUpTransition(0.36)}
          className="grid gap-4"
        >
          {pillars.map((pillar, index) => (
            <SurfaceCard
              key={pillar.title}
              className="group rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.06]"
            >
              <div className="flex items-start gap-4">
                <span className="font-display text-4xl text-white/25">0{index + 1}</span>
                <div>
                  <h3 className="text-xl text-white">{pillar.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">{pillar.description}</p>
                </div>
              </div>
            </SurfaceCard>
          ))}
        </motion.div>
      </section>
    </PageShell>
  );
}
