/**
 * VaultForm — Orchestration Pipeline Configuration
 *
 * Defines the 5-phase product development pipeline.
 * Each phase has defined inputs, outputs, and gate criteria
 * that must be satisfied before advancing.
 */

export type PhaseStatus = "pending" | "in_progress" | "review" | "completed" | "blocked";

export interface Phase {
  id: string;
  name: string;
  order: number;
  owner: string;
  status: PhaseStatus;
  inputs: string[];
  outputs: string[];
  gateCriteria: string[];
}

export interface PipelineConfig {
  project: string;
  version: string;
  phases: Phase[];
}

const pipeline: PipelineConfig = {
  project: "VaultForm",
  version: "1.0.0",
  phases: [
    {
      id: "planning",
      name: "Planning",
      order: 1,
      owner: "PM",
      status: "completed",
      inputs: ["Product idea", "Market research"],
      outputs: ["PRD", "User stories", "Wireframes", "Tech spec"],
      gateCriteria: [
        "Business owner approval",
        "User stories cover MVP scope",
        "Technical feasibility confirmed",
      ],
    },
    {
      id: "design",
      name: "Design",
      order: 2,
      owner: "Designer",
      status: "completed",
      inputs: ["PRD", "User stories"],
      outputs: ["Design system", "Component specs", "UI/UX flows"],
      gateCriteria: [
        "Design system consistency check",
        "Accessibility compliance (WCAG 2.1 AA)",
        "Responsive design coverage",
      ],
    },
    {
      id: "development",
      name: "Development",
      order: 3,
      owner: "Developer",
      status: "in_progress",
      inputs: ["Design specs", "Tech spec"],
      outputs: ["Working application", "API documentation", "Unit tests"],
      gateCriteria: [
        "All features implemented per spec",
        "Code review passed",
        "Lint and type-check clean",
        "No secrets in codebase",
      ],
    },
    {
      id: "qa",
      name: "QA",
      order: 4,
      owner: "QA",
      status: "pending",
      inputs: ["Built application", "Test plan"],
      outputs: ["Test results report", "Security audit report", "Performance report"],
      gateCriteria: [
        "All tests passing",
        "Security audit passed (OWASP Top 10)",
        "E2E encryption integrity verified",
        "No critical or high vulnerabilities",
      ],
    },
    {
      id: "launch",
      name: "Launch",
      order: 5,
      owner: "DevOps",
      status: "pending",
      inputs: ["QA-approved build"],
      outputs: ["Production deployment", "Monitoring dashboards"],
      gateCriteria: [
        "Health checks passing",
        "Monitoring and alerting configured",
        "Rollback plan documented",
        "DNS and SSL configured",
      ],
    },
  ],
};

export default pipeline;
