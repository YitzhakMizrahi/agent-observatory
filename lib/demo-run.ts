export type StepStatus = "complete" | "active" | "queued";

export type TimelineStep = {
  id: string;
  agent: string;
  title: string;
  summary: string;
  status: StepStatus;
};

export type EvidenceItem = {
  source: string;
  insight: string;
  confidence: string;
};

export type AgentNote = {
  title: string;
  note: string;
};

export type MemoSection = {
  title: string;
  body: string;
};

export type DemoRun = {
  slug: string;
  prompt: string;
  status: string;
  recommendation: string;
  confidence: string;
  dissentCount: number;
  question: string;
  context: {
    company: string;
    market: string;
    constraint: string;
    outcome: string;
  };
  memoPreview: {
    title: string;
    summary: string;
  };
  timeline: TimelineStep[];
  evidence: EvidenceItem[];
  agentNotes: AgentNote[];
  memoSections: MemoSection[];
  risks: string[];
  nextActions: string[];
};

export type InvestigationDraft = {
  title: string;
  prompt: string;
  company: string;
  market: string;
  constraint: string;
  outcome: string;
};

export const intakeDefaults: InvestigationDraft = {
  title: "New investigation",
  prompt: "Should we enter the trust-sensitive operator segment this quarter?",
  company: "Northstar OS",
  market: "Trust-sensitive workflow tools for growing operators",
  constraint: "Small launch team, 90-day runway for proof, no enterprise sales force yet",
  outcome: "A wedge-first recommendation with risks, dissent, and a 30-day action plan",
};

export const demoRun: DemoRun = {
  slug: "demo",
  prompt: "Should we enter the trust-sensitive operator segment this quarter?",
  status: "Approval pause",
  recommendation: "Launch through a trust-first wedge.",
  confidence: "71%",
  dissentCount: 2,
  question: "Should we enter the trust-sensitive operator segment this quarter?",
  context: {
    company: "Northstar OS",
    market: "Trust-sensitive workflow tools for growing operators",
    constraint: "Small launch team, 90-day proof window, no enterprise sales force yet",
    outcome: "A decision memo that recommends whether to launch now or validate through a narrower entry point",
  },
  memoPreview: {
    title: "Q3 category wedge memo",
    summary:
      "Recommendation: enter through an opinionated wedge for trust-sensitive operators before expanding upmarket.",
  },
  timeline: [
    {
      id: "01",
      agent: "Planner",
      title: "Framed the decision landscape",
      summary: "Split the question into segment demand, defensibility, and launch timing.",
      status: "complete",
    },
    {
      id: "02",
      agent: "Researcher",
      title: "Mapped demand signals",
      summary: "Collected qualitative signals from competitors, pricing, and investor narratives.",
      status: "complete",
    },
    {
      id: "03",
      agent: "Critic",
      title: "Flagged overconfidence",
      summary: "Challenged weak assumptions around retention and distribution leverage.",
      status: "complete",
    },
    {
      id: "04",
      agent: "Approval",
      title: "Awaiting human direction",
      summary: "Choose whether to push upmarket now or validate with a wedge offer first.",
      status: "active",
    },
    {
      id: "05",
      agent: "Synthesizer",
      title: "Memo drafting",
      summary: "Will assemble recommendation, evidence, and dissent once direction is approved.",
      status: "queued",
    },
  ],
  evidence: [
    {
      source: "Competitor pricing audit",
      insight: "The premium tier is crowded, but the lower-maturity segment remains under-narrated.",
      confidence: "High confidence",
    },
    {
      source: "Founder interview cluster",
      insight: "Operators care more about implementation confidence than raw feature breadth.",
      confidence: "Medium confidence",
    },
    {
      source: "Market narrative review",
      insight: "The category is shifting from speed claims toward trust and proof of judgment.",
      confidence: "High confidence",
    },
  ],
  agentNotes: [
    {
      title: "Planner",
      note: "Optimized the run around one decisive output: whether this is the right quarter to move.",
    },
    {
      title: "Researcher",
      note: "Weighted sources with stronger operator credibility over high-volume commentary.",
    },
    {
      title: "Critic",
      note: "The strongest challenge is not market size, but whether the current product shape earns trust.",
    },
  ],
  memoSections: [
    {
      title: "Executive summary",
      body: "Enter the segment through a trust-first wedge that proves judgment and implementation confidence before broadening the category story.",
    },
    {
      title: "Market opening",
      body: "The segment is under-served by products that speak to operational risk, even as broader competitors crowd the premium narrative.",
    },
    {
      title: "Contrarian risk",
      body: "The biggest threat is not demand; it is launching a message that overpromises maturity before the product earns that trust.",
    },
    {
      title: "Recommended move",
      body: "Launch a narrower offer centered on trust-sensitive teams, then expand once referenceable proof exists.",
    },
    {
      title: "Next 30 days",
      body: "Validate the wedge with five operator conversations, one opinionated landing narrative, and one proof-of-confidence workflow demo.",
    },
  ],
  risks: [
    "The current product story may still read as broad feature ambition rather than operator confidence.",
    "Without stronger implementation proof, the wedge could look like positioning theater instead of earned authority.",
  ],
  nextActions: [
    "Test the wedge narrative with five trust-sensitive operators.",
    "Create a proof-focused landing page that emphasizes judgment over breadth.",
    "Capture one high-conviction case study before broadening the segment story.",
  ],
};

export function getDemoRunPath(run: DemoRun): string {
  return `/run/${run.slug}`;
}

export function getDemoMemoPath(run: DemoRun): string {
  return `/memo/${run.slug}`;
}

export function getActiveTimelineStep(run: DemoRun): TimelineStep {
  return run.timeline.find((item) => item.status === "active") ?? run.timeline[0];
}

export function getPrimaryMemoSection(run: DemoRun): MemoSection | undefined {
  return run.memoSections[0];
}
