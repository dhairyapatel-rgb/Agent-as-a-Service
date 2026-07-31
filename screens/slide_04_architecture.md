# Slide 4: Speed to Value — Architecture & Tech Stack

## Screen Overview
- **Slide ID**: `slide-04-architecture`
- **Purpose**: Demonstrate IndiaNIC's strategic technical approach — acting as the Orchestrator and Integrator using mature cloud ecosystems without reinventing the wheel.
- **Layout Type**: Stacked Layer Architecture Diagram & Tech Matrix.

---

## Content & Copy Breakdown

### Kicker
- **Text**: `— ARCHITECTURE · ORCHESTRATION & INTEGRATION`
- **Font**: JetBrains Mono, 11px, ALL CAPS

### Headline
- **Text**: How we build without *reinventing* the wheel.
- **Display Font**: Inter Tight 800
- **Italic Accent**: *reinventing* set in Fraunces Variable Italic
- **Color**: Primary white (`#FFFFFF`)

### Lede Copy
- **Text**: Speed to Value. We leverage industry-standard AI ecosystems combined with IndiaNIC’s custom integration framework for enterprise-grade security and deterministic outcomes.

---

## Technical Stack Blueprint (Visual Layers)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ Layer 1: Client Enterprise System & APIs                                               │
│ (Salesforce, SAP, Custom PostgreSQL, REST/GraphQL APIs, Internal Microservices)        │
└────────────────────────────────────────────────────────────────────────────────────────┘
                                           ▲
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ Layer 2: Agent Orchestration Engine                                                    │
│ • LangGraph (Cyclic, stateful workflow management & multi-step memory)                  │
│ • CrewAI (Role-based multi-agent collaboration & delegation)                           │
└────────────────────────────────────────────────────────────────────────────────────────┘
                                           ▲
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ Layer 3: Cloud Backbone & LLM Infrastructure                                            │
│ • AWS Bedrock Agents / Azure OpenAI Assistants / Google Vertex AI                      │
│ Enterprise scaling, zero-retraining data privacy, fine-tuned model execution           │
└────────────────────────────────────────────────────────────────────────────────────────┘
                                           ▲
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ Layer 4: IndiaNIC Proprietary Value-Add & Governance Layer                             │
│ • Custom API Plumbing & Middleware Connectors                                           │
│ • Deterministic Safety Guardrails & System Prompts                                     │
│ • Human-in-the-Loop (HITL) Audit & Approval Dashboard                                  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## Three Technical Pillars

1. **Agent Frameworks**: Open-source orchestration libraries (LangGraph / CrewAI) for role definition and tool routing out of the box.
2. **Cloud-Native Backbone**: AWS Bedrock, Azure OpenAI, Vertex AI handling serverless scaling, SOC2 compliance, and model infrastructure.
3. **IndiaNIC Proprietary Blueprint**: Integration plumbing, strict guardrails, and HITL dashboards.

---

## Styling Specs
- **Layer Cards**: `border: 1px solid rgba(255,255,255,0.08)`, `background: #121212`, `border-radius: 14px`.
- **Icons**: Lucide `GitBranch`, `Cloud`, `Server`, `Lock`, `Workflow` (stroke 1.6).
- **Accent Lines**: Animated gradient border connecting Orchestration and Cloud Backbone.
