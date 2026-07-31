# Slide 7: Safety, Governance & Human-in-the-Loop (HITL)

## Screen Overview
- **Slide ID**: `slide-07-governance`
- **Purpose**: Build client trust by demonstrating strict permission boundaries, deterministic guardrails, and Human-in-the-Loop approval workflows for high-risk operations.
- **Layout Type**: Feature Highlight Split with Dashboard UI Mockup Preview.

---

## Content & Copy Breakdown

### Kicker
- **Text**: `— GOVERNANCE & SAFETY · TRUST & COMPLIANCE`
- **Font**: JetBrains Mono, 11px, ALL CAPS

### Headline
- **Text**: Autonomous speed with complete *human* oversight.
- **Display Font**: Inter Tight 800
- **Italic Accent**: *human* set in Fraunces Variable Italic
- **Color**: Primary white (`#FFFFFF`)

### Lede Copy
- **Text**: Reliability you can measure. Agents operate within strict permission boundaries. For high-stakes operations, the system pauses and requests human validation.

---

## Key Governance Features

### 1. Deterministic Guardrails
- Hard boundaries around spend thresholds, sensitive data access (PII masking), and API rate limits.

### 2. Human-in-the-Loop (HITL) Triggers
- Any action exceeding risk thresholds (e.g. refund > $500, wire payment, contract sign-off) automatically pauses execution and routes an approval card to human managers via Slack, Teams, or Dashboard.

### 3. Full Audit Log & Lineage
- Complete JSON trace logs recording every prompt, tool call, API request, response, and human decision timestamp.

---

## Interactive Dashboard UI Mockup (Right Rail Visual)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ [● LIVE GOVERNANCE MONITOR]                        Agent ID: #AGNT-7821 (Finance Bot)  │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Status: ⏸ PAUSED FOR HUMAN APPROVAL                                                   │
│ Action Request: Execute Vendor Wire Payment ($4,850.00 -> Acme Corp)                  │
│ Audit Check: Invoice matched with PO #9910. Contract terms verified compliant.        │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ [ APPROVE & EXECUTE ] (Flame CTA)                   [ REJECT / ESCALATE ] (Outlined)   │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## Styling Specs
- **Dashboard Card**: `border-radius: 20px`, `background: #0D0D0D`, `border: 1px solid rgba(255,107,26,0.3)`.
- **Status Indicator**: Animated pulse badge (`.avail-dot`) in amber/orange.
- **Icons**: Lucide `ShieldAlert`, `UserCheck`, `FileCheck`, `Lock` (stroke 1.6).
