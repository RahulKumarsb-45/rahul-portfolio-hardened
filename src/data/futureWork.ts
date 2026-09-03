export type FutureWorkItem = {
  id: string;
  title: string;
  description: string;
  status: "planned" | "in-progress" | "exploring";
};

export const futureWork: FutureWorkItem[] = [
  {
    id: "agentic-backends",
    title: "Agentic backend systems",
    description:
      "Exploring multi-step AI agents that can plan, call tools, and verify their own outputs inside production-style backend workflows.",
    status: "in-progress",
  },
  {
    id: "eval-frameworks",
    title: "Deterministic evaluation frameworks",
    description:
      "Building reusable frameworks for testing AI-driven systems with mocked clocks, concurrent request simulation, and security-focused acceptance criteria.",
    status: "in-progress",
  },
  {
    id: "rag-pipelines",
    title: "Production RAG pipelines",
    description:
      "Going deeper into retrieval-augmented generation — chunking strategies, hybrid search, and grounding responses in real data sources.",
    status: "exploring",
  },
  {
    id: "scalable-apis",
    title: "Scaling backend services",
    description:
      "Learning more about distributed systems, caching layers, and observability to make backend services production-grade at scale.",
    status: "planned",
  },
];
