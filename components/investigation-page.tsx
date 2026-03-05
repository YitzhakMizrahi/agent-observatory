"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

import { ActionLink } from "@/components/ui/action-link";
import { PageShell } from "@/components/ui/page-shell";
import { ReadonlyField } from "@/components/ui/readonly-field";
import { SectionLabel } from "@/components/ui/section-label";
import { SiteHeader } from "@/components/ui/site-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { demoRun, getDemoRunPath, intakeDefaults } from "@/lib/demo-run";
import { fadeUpTransition } from "@/lib/motion";

export function InvestigationPage() {
  return (
    <PageShell backgroundClassName="bg-[radial-gradient(circle_at_18%_20%,rgba(214,178,92,0.12),transparent_24%),radial-gradient(circle_at_82%_12%,rgba(125,158,255,0.08),transparent_18%),linear-gradient(180deg,rgba(12,14,18,0.18),rgba(12,14,18,0.94))]">
      <SiteHeader
        eyebrow="New investigation"
        title="Frame the strategic question."
        actions={
          <ActionLink href="/" variant="ghost">
            <ArrowLeft className="size-4" />
            Back
          </ActionLink>
        }
      />

      <section className="relative mx-auto mt-10 grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <motion.section
          {...fadeUpTransition()}
        >
          <SurfaceCard className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(19,22,29,0.94),rgba(11,13,18,0.92))] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.42)]">
            <div className="flex items-start justify-between gap-6">
              <div>
                <SectionLabel className="tracking-[0.3em]">Drafted intake</SectionLabel>
                <h2 className="mt-4 font-display text-3xl text-white">{intakeDefaults.title}</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/62">
                  This first version uses a polished seeded brief so the product feels alive immediately. Later, this
                  page can become a real submission flow backed by persisted run state.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <Sparkles className="size-3.5 text-[var(--color-accent)]" />
                Guided setup
              </div>
            </div>

            <div className="mt-8 grid gap-5">
              <ReadonlyField label="Strategic question" value={intakeDefaults.prompt} textarea />
              <div className="grid gap-5 lg:grid-cols-2">
                <ReadonlyField label="Company" value={intakeDefaults.company} />
                <ReadonlyField label="Market" value={intakeDefaults.market} />
              </div>
              <ReadonlyField label="Constraint" value={intakeDefaults.constraint} textarea />
              <ReadonlyField label="Desired outcome" value={intakeDefaults.outcome} textarea />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ActionLink href={getDemoRunPath(demoRun)} variant="primary" className="px-5 py-3 font-medium">
                Begin demo run
                <ArrowRight className="size-4" />
              </ActionLink>
              <p className="text-sm text-white/52">
                Planner, Researcher, and Critic will frame the first pass automatically.
              </p>
            </div>
          </SurfaceCard>
        </motion.section>

        <motion.aside
          {...fadeUpTransition(0.12)}
          className="space-y-5"
        >
          <SurfaceCard className="space-y-4">
            <SectionLabel>What happens next</SectionLabel>
            <div className="mt-4 space-y-4">
              {[
                "Planner decomposes the strategic decision into investigative tracks.",
                "Researcher collects signals and operator-grade evidence.",
                "Critic challenges weak assumptions before synthesis begins.",
                "You approve or redirect before the memo is finalized.",
              ].map((item, index) => (
                <div key={item} className="flex gap-4">
                  <span className="font-display text-3xl text-white/28">0{index + 1}</span>
                  <p className="text-sm leading-7 text-white/60">{item}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard className="bg-white/[0.03]">
            <SectionLabel>Outcome shape</SectionLabel>
            <p className="mt-4 font-display text-3xl text-white">Board-ready strategy memo</p>
            <p className="mt-4 text-sm leading-7 text-white/60">
              The end state is not chat history. It is a memo with a recommendation, visible dissent, evidence, and
              next actions.
            </p>
          </SurfaceCard>
        </motion.aside>
      </section>
    </PageShell>
  );
}
