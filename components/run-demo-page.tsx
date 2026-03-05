"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Sparkles } from "lucide-react";
import clsx from "clsx";

import { ActionLink } from "@/components/ui/action-link";
import { PageShell } from "@/components/ui/page-shell";
import { SectionLabel } from "@/components/ui/section-label";
import { SiteHeader } from "@/components/ui/site-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { demoRun, getActiveTimelineStep, getDemoMemoPath } from "@/lib/demo-run";

const stepStyles: Record<string, string> = {
  complete: "border-white/10 bg-white/[0.04] text-white/76",
  active: "border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 text-white shadow-[0_18px_40px_rgba(214,178,92,0.1)]",
  queued: "border-white/8 bg-transparent text-white/42",
};

export function RunDemoPage() {
  const activeStep = getActiveTimelineStep(demoRun);

  return (
    <PageShell backgroundClassName="bg-[radial-gradient(circle_at_25%_20%,rgba(214,178,92,0.1),transparent_25%),radial-gradient(circle_at_85%_12%,rgba(133,168,255,0.09),transparent_18%),linear-gradient(180deg,rgba(12,14,18,0.2),rgba(12,14,18,0.92))]">
      <SiteHeader
        eyebrow="Demo run"
        title={demoRun.question}
        actions={
          <>
            <ActionLink href="/investigation/new" variant="ghost" className="text-white/74">
              <ArrowLeft className="size-4" />
              Intake
            </ActionLink>
            <ActionLink href={getDemoMemoPath(demoRun)} variant="secondary">
              Continue memo
              <ArrowRight className="size-4" />
            </ActionLink>
          </>
        }
      />

      <section className="relative mx-auto mt-10 grid max-w-7xl gap-6 xl:grid-cols-[260px_minmax(0,1fr)_360px]">
        <aside className="space-y-4">
          <SurfaceCard className="rounded-[1.6rem]">
            <SectionLabel className="tracking-[0.3em]">Run state</SectionLabel>
            <p className="mt-4 font-display text-3xl text-white">{demoRun.status}</p>
            <p className="mt-3 text-sm leading-7 text-white/60">
              The system has reached a strategic fork and is waiting for human direction before drafting the final recommendation.
            </p>
          </SurfaceCard>

          <SurfaceCard className="rounded-[1.6rem] bg-white/[0.03]">
            <SectionLabel className="tracking-[0.3em]">Agents online</SectionLabel>
            <div className="mt-4 space-y-4">
              {demoRun.agentNotes.map((agent) => (
                <div key={agent.title} className="border-b border-white/8 pb-4 last:border-none last:pb-0">
                  <p className="text-base text-white">{agent.title}</p>
                  <p className="mt-2 text-sm leading-7 text-white/56">{agent.note}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </aside>

        <section className="space-y-6">
          <SurfaceCard className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(20,22,30,0.95),rgba(12,14,18,0.93))] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <SectionLabel className="tracking-[0.3em]">Narrative timeline</SectionLabel>
                <h2 className="mt-3 font-display text-3xl text-white">Visible orchestration</h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <Sparkles className="size-3.5 text-[var(--color-accent)]" />
                Live demo state
              </div>
            </div>

            <div className="space-y-4">
              {demoRun.timeline.map((step, index) => (
                <motion.article
                  key={step.id}
                  className={clsx(
                    "relative rounded-[1.6rem] border p-5 transition",
                    stepStyles[step.status],
                  )}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="mt-1">
                        {step.status === "complete" ? (
                          <CheckCircle2 className="size-5 text-[var(--color-accent)]" />
                        ) : (
                          <Clock3 className="size-5 text-white/70" />
                        )}
                      </div>
                      <div>
                        <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--color-muted)]">{step.agent}</p>
                        <h3 className="mt-2 text-xl text-white">{step.title}</h3>
                        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/62">{step.summary}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.26em] text-white/52">
                      {step.status}
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </SurfaceCard>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <SurfaceCard className="rounded-[1.85rem] border-[var(--color-accent)]/28 bg-[linear-gradient(180deg,rgba(214,178,92,0.08),rgba(214,178,92,0.03))] p-6">
              <SectionLabel>Approval checkpoint</SectionLabel>
              <h3 className="mt-4 font-display text-3xl text-white">Approve the wedge-first recommendation?</h3>
              <p className="mt-4 text-sm leading-7 text-white/68">
                The system recommends entering through a narrower, trust-heavy offer before making the broader upmarket narrative. The critic agrees on timing, but wants stronger evidence that the current product earns operational confidence.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <ActionLink
                  href={getDemoMemoPath(demoRun)}
                  variant="primary"
                  className="justify-center px-4 py-3 text-center font-medium"
                >
                  Approve direction
                </ActionLink>
                <button className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white/76 transition hover:bg-white/[0.08]">
                  Redirect thesis
                </button>
                <button className="rounded-full border border-white/12 bg-transparent px-4 py-3 text-sm text-white/58 transition hover:border-white/20 hover:text-white/76">
                  Request stronger proof
                </button>
              </div>
            </SurfaceCard>

            <SurfaceCard className="rounded-[1.85rem] bg-white/[0.03] p-6">
              <SectionLabel>Selected step</SectionLabel>
              <h3 className="mt-4 font-display text-3xl text-white">{activeStep.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/62">{activeStep.summary}</p>

              <div className="mt-6 rounded-[1.4rem] border border-white/10 bg-black/20 p-4">
                <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--color-muted)]">Human effect</p>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  Your decision here changes the final memo framing, the recommendation confidence, and which risks remain in the published artifact.
                </p>
              </div>
            </SurfaceCard>
          </div>
        </section>

        <aside className="space-y-6">
          <SurfaceCard className="rounded-[1.8rem]">
            <SectionLabel className="tracking-[0.3em]">Evidence band</SectionLabel>
            <div className="mt-4 space-y-4">
              {demoRun.evidence.map((item) => (
                <article key={item.source} className="rounded-[1.4rem] border border-white/8 bg-black/10 p-4">
                  <p className="text-sm text-white">{item.source}</p>
                  <p className="mt-3 text-sm leading-7 text-white/58">{item.insight}</p>
                  <p className="mt-3 text-[0.68rem] uppercase tracking-[0.24em] text-[var(--color-accent)]">{item.confidence}</p>
                </article>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard className="rounded-[1.8rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5">
            <SectionLabel className="tracking-[0.3em]">Memo preview</SectionLabel>
            <h3 className="mt-4 font-display text-3xl text-white">{demoRun.recommendation}</h3>
            <p className="mt-4 text-sm leading-7 text-white/60">{demoRun.memoSections[0]?.body}</p>

            <div className="mt-6 space-y-3 text-sm text-white/62">
              <div className="flex items-center justify-between border-b border-white/8 pb-2">
                <span>Recommendation confidence</span>
                <span className="text-[var(--color-accent)]">{demoRun.confidence}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/8 pb-2">
                <span>Open dissent threads</span>
                <span>{demoRun.dissentCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Human approval status</span>
                <span>Required</span>
              </div>
            </div>

            <ActionLink href={getDemoMemoPath(demoRun)} variant="ghost" className="mt-6 px-0 py-0 text-white/76">
              Open final memo
              <ArrowRight className="size-4" />
            </ActionLink>
          </SurfaceCard>
        </aside>
      </section>
    </PageShell>
  );
}
