"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileText, Sparkles } from "lucide-react";

import { ActionLink } from "@/components/ui/action-link";
import { PageShell } from "@/components/ui/page-shell";
import { SectionLabel } from "@/components/ui/section-label";
import { SiteHeader } from "@/components/ui/site-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { demoRun, getDemoRunPath } from "@/lib/demo-run";
import { fadeUpTransition } from "@/lib/motion";

export function MemoPage() {
  return (
    <PageShell backgroundClassName="bg-[radial-gradient(circle_at_top,rgba(214,178,92,0.12),transparent_28%),radial-gradient(circle_at_78%_10%,rgba(125,158,255,0.08),transparent_18%),linear-gradient(180deg,rgba(10,12,17,0.24),rgba(10,12,17,0.96))]" className="pb-24">
      <SiteHeader
        eyebrow="Final memo"
        title={demoRun.recommendation}
        actions={
          <>
            <ActionLink href={getDemoRunPath(demoRun)} variant="ghost">
              <ArrowLeft className="size-4" />
              Back to run
            </ActionLink>
            <ActionLink href="/" variant="secondary">
              New cycle
              <ArrowRight className="size-4" />
            </ActionLink>
          </>
        }
        className="max-w-6xl"
      />

      <section className="relative mx-auto mt-10 grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_290px]">
        <motion.article
          {...fadeUpTransition()}
        >
          <SurfaceCard className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(19,22,29,0.95),rgba(11,13,18,0.94))] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.44)]">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-6">
              <div>
                <SectionLabel className="tracking-[0.3em]">Executive framing</SectionLabel>
                <h2 className="mt-4 max-w-2xl font-display text-5xl leading-tight text-white">
                  Enter through a trust-first wedge before broadening the premium story.
                </h2>
              </div>
              <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/70">
                <p>
                  Confidence: <span className="text-[var(--color-accent)]">{demoRun.confidence}</span>
                </p>
                <p className="mt-2">Open dissent: {demoRun.dissentCount}</p>
              </div>
            </div>

            <div className="mt-8 space-y-8">
              {demoRun.memoSections.map((section) => (
                <section key={section.title}>
                  <SectionLabel>{section.title}</SectionLabel>
                  <p className="mt-3 max-w-3xl text-base leading-8 text-white/72">{section.body}</p>
                </section>
              ))}
            </div>
          </SurfaceCard>
        </motion.article>

        <motion.aside
          {...fadeUpTransition(0.12)}
          className="space-y-6"
        >
          <SurfaceCard>
            <div className="flex items-center gap-3">
              <FileText className="size-4 text-[var(--color-accent)]" />
              <SectionLabel>Supporting evidence</SectionLabel>
            </div>
            <div className="mt-4 space-y-4">
              {demoRun.evidence.map((item) => (
                <article key={item.source} className="rounded-[1.3rem] border border-white/8 bg-black/12 p-4">
                  <p className="text-sm text-white">{item.source}</p>
                  <p className="mt-2 text-sm leading-7 text-white/56">{item.insight}</p>
                  <p className="mt-3 text-[0.68rem] uppercase tracking-[0.24em] text-[var(--color-accent)]">{item.confidence}</p>
                </article>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard className="bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <Sparkles className="size-4 text-[var(--color-accent)]" />
              <SectionLabel>Risks and dissent</SectionLabel>
            </div>
            <ul className="mt-4 space-y-4 text-sm leading-7 text-white/60">
              {demoRun.risks.map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </SurfaceCard>

          <SurfaceCard className="bg-white/[0.03]">
            <SectionLabel>Next actions</SectionLabel>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-white/60">
              {demoRun.nextActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </SurfaceCard>
        </motion.aside>
      </section>
    </PageShell>
  );
}
