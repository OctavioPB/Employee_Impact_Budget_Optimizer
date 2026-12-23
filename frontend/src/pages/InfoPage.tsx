import React, { useState } from 'react'
import Eyebrow from '../components/Eyebrow'

interface InfoPageProps {
  onLaunch: () => void
}

type InfoTab = 'business' | 'engineering'

// ── Shared styles ────────────────────────────────────────────────────────

const hero: React.CSSProperties = {
  backgroundColor: 'var(--primary)',
  backgroundImage: `
    linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
  `,
  backgroundSize: '48px 48px',
  padding:        '48px 48px 0',
}

const heroInner: React.CSSProperties = {
  maxWidth: 'var(--max-width-content)',
  margin:   '0 auto',
}

const body: React.CSSProperties = {
  backgroundColor: 'var(--light)',
  minHeight:       '60vh',
}

const section: React.CSSProperties = {
  maxWidth: 'var(--max-width-content)',
  margin:   '0 auto',
  padding:  '56px 48px',
}

const card: React.CSSProperties = {
  backgroundColor: 'var(--white)',
  borderRadius:    'var(--radius-md)',
  padding:         '28px',
  boxShadow:       'var(--shadow-card)',
  border:          '1px solid var(--primary-10)',
}

const grid2: React.CSSProperties = {
  display:             'grid',
  gridTemplateColumns: '1fr 1fr',
  gap:                 24,
}

const divider: React.CSSProperties = {
  height:     1,
  background: 'var(--primary-10)',
  margin:     '48px 0',
}

// ── Sub-components ───────────────────────────────────────────────────────

function KpiStat({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ borderLeft: '2px solid var(--gold)', paddingLeft: 18 }}>
      <div style={{ fontFamily: 'var(--fd)', fontSize: 34, fontWeight: 300, color: 'var(--gold-light)', lineHeight: 1, marginBottom: 8 }}>
        {value}
      </div>
      <div style={{ fontFamily: 'var(--fb)', fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.55 }}>
        {label}
      </div>
    </div>
  )
}

function PainCard({ title, body: b }: { title: string; body: string }) {
  return (
    <div style={{ ...card, borderLeft: '3px solid var(--status-red)', padding: '20px 22px' }}>
      <div style={{ fontFamily: 'var(--fd)', fontSize: 15, fontWeight: 400, color: 'var(--dark)', marginBottom: 8 }}>{title}</div>
      <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', lineHeight: 1.75, margin: 0 }}>{b}</p>
    </div>
  )
}

function CapabilityCard({
  num, title, pain, what, matters, limit,
}: {
  num: number; title: string; pain: string; what: string; matters: string; limit?: string
}) {
  return (
    <div style={{ ...card, display: 'flex', flexDirection: 'column', gap: 0 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--fd)', fontSize: 40, fontWeight: 300, color: 'var(--primary-30)', lineHeight: 1, flexShrink: 0, marginTop: 2 }}>
          {num}
        </div>
        <div>
          <div style={{ fontFamily: 'var(--fb)', fontSize: 9, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--status-red)', marginBottom: 5, opacity: 0.85 }}>
            Pain resolved
          </div>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 12, color: '#475569', lineHeight: 1.6, margin: '0 0 10px', fontStyle: 'italic' }}>{pain}</p>
          <div style={{ fontFamily: 'var(--fd)', fontSize: 17, fontWeight: 400, color: 'var(--dark)' }}>{title}</div>
        </div>
      </div>
      <div style={{ width: 32, height: 2, background: 'var(--gold)', borderRadius: 2, marginBottom: 14 }} />
      <div style={{ fontFamily: 'var(--fb)', fontSize: 9, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: 6 }}>What it does</div>
      <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#334155', lineHeight: 1.8, margin: '0 0 16px' }}>{what}</p>
      <div style={{ fontFamily: 'var(--fb)', fontSize: 9, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: 6 }}>Why it matters</div>
      <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#334155', lineHeight: 1.8, margin: 0 }}>{matters}</p>
      {limit && (
        <p style={{ fontFamily: 'var(--fb)', fontSize: 11, color: 'var(--mid)', lineHeight: 1.6, margin: '14px 0 0', fontStyle: 'italic', borderTop: '1px solid var(--primary-10)', paddingTop: 12 }}>
          Limitation: {limit}
        </p>
      )}
    </div>
  )
}

// ── Business View ────────────────────────────────────────────────────────

function BusinessView() {
  return (
    <div style={body}>
      <div style={section}>

        {/* ── Where workforce planning breaks down ── */}
        <Eyebrow>The Problem</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Where current workforce planning breaks down.
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 14, color: '#475569', maxWidth: 680, lineHeight: 1.8, marginBottom: 36 }}>
          Most organizations manage workforce cost through spreadsheets, HRIS exports, and finance models that treat headcount as a line item. These tools are adequate for steady-state reporting. They are not adequate when cost pressure demands decisions about which roles and people represent the highest organizational value — and which carry the highest risk if lost.
        </p>

        <div style={grid2}>
          <PainCard
            title="Budget cuts default to salary, not value"
            body="Without a systematic measure of organizational impact, cost reduction decisions fall back on annual salary as a proxy for contribution. This consistently undervalues employees whose importance is structural — those who connect teams, hold rare skills, or sit on critical knowledge paths — and overvalues tenure as a signal of indispensability." />
          <PainCard
            title="Attrition risk surfaces after resignation"
            body="Exit interviews and offboarding surveys arrive after the decision is irreversible. There is no standard mechanism to identify who is likely to leave before they hand in notice. High-impact departures are therefore treated as surprises rather than addressable risks with a probability and a lead time." />
          <PainCard
            title="Collaboration dependencies are invisible in org charts"
            body="Formal reporting structures capture hierarchy, not information flow. The employee who informally connects two departments, resolves cross-team friction, or acts as the primary knowledge broker for a technical domain does not appear in a headcount report. Their departure fragments teams in ways that become visible only after the fact." />
          <PainCard
            title="Scenario modeling takes days and produces one answer"
            body="A single 'what does a 12% budget reduction look like for Engineering?' analysis built in a spreadsheet takes an analyst two to three days, introduces manual error, and produces a single result with no sensitivity analysis. When assumptions change — as they always do — the analysis must restart from scratch." />
          <PainCard
            title="Budget forecasts carry no uncertainty"
            body="HR submits a payroll projection. Finance plans against it as though it were a certainty. There is no confidence interval, no stress test, and no quantification of how much that number is likely to shift due to attrition variance, salary inflation, or seasonal cost patterns." />
          <PainCard
            title="Workforce decisions lack documented justification"
            body="In regulated industries and in organizations subject to employment law, a decision that results in someone not being retained carries legal and compliance exposure unless it has a data-supported, role-appropriate, documented rationale. Most current processes cannot provide this at the individual level." />
          <PainCard
            title="Institutional knowledge has no inventory"
            body="When a senior engineer or domain specialist leaves, the organization often discovers only afterward which processes, client relationships, system behaviors, and undocumented decisions lived exclusively in that person's head. Knowledge transfer is treated as an offboarding task rather than a continuous risk management practice." />
          <PainCard
            title="Pay equity gaps are discovered in litigation, not analysis"
            body="Compensation disparities by gender, age bracket, or tenure cohort that are not explained by role, seniority, or performance are a structural and legal risk. Most organizations have no mechanism to surface these gaps systematically before they become complaints or regulatory inquiries." />
          <PainCard
            title="Disengagement accumulates in the background, invisible until departure"
            body="Behavioral signals — declining calendar density, reduced cross-team interaction, increasing after-hours work — change gradually weeks or months before formal disengagement or resignation. Without continuous signal monitoring, these patterns become visible only in retrospect." />
          <PainCard
            title="Workforce decisions are made in silos, then announced"
            body="Budget decisions that affect multiple teams are frequently made in sequence by separate stakeholders with no shared view of assumptions, constraints, or conflicts. The deliberation happens informally, the rationale is not captured, and the outcome cannot be reconstructed or defended after the fact." />
        </div>

        <div style={divider} />

        {/* ── Capability deep-dive ── */}
        <Eyebrow>Platform Capabilities</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Seventeen capabilities, each addressing a specific failure mode.
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 14, color: '#475569', maxWidth: 680, lineHeight: 1.8, marginBottom: 36 }}>
          The platform does not replace workforce judgment. It structures the information on which that judgment depends — making implicit assumptions explicit, quantifying risks that are currently described qualitatively, and creating a documented record of how decisions were reached.
        </p>

        <div style={grid2}>
          <CapabilityCard
            num={1}
            title="Impact Scoring"
            pain="Cost decisions are made without a systematic measure of who generates disproportionate organizational value."
            what="Every employee receives a composite 0–100 impact score built from four independently weighted inputs: KPI performance (latest score and its trend), collaboration network centrality (how frequently the employee sits on the shortest path between other employees in the actual information flow graph), skill criticality (how rare the employee's skills and knowledge are across the workforce), and a replacement-cost factor (salary relative to the department median). The score is recomputed whenever underlying data is refreshed."
            matters="The score makes the cost-versus-value trade-off explicit at the individual level. A $140K employee with a score of 88 and a $95K employee with a score of 31 are not equivalent budget line items, even though the salary gap might suggest otherwise. This shifts the conversation from 'how much does this person cost?' to 'what does it cost the organization if this person leaves?'"
            limit="The score reflects data at a point in time. A recent promotion, a performance improvement plan, or a role transfer will not be reflected until the next scoring cycle. It is a signal, not a ground truth." />

          <CapabilityCard
            num={2}
            title="Budget Optimization"
            pain="There is no systematic way to identify which combination of retention decisions maximizes organizational impact within a given budget constraint."
            what="An Integer Linear Programming solver (PuLP/CBC) takes a budget target and returns the set of employees retained in the simulation that maximizes total impact within the constraint. Impact is measured as each person's rank percentile minus a fixed cost per person kept (default 10 points), so that headcount is never free. Three hard constraints are enforced by default: the total retained payroll cannot exceed the budget ceiling, every team must retain at least one leadership-tier employee, and every critical skill in the org must remain covered by at least one retained employee. Each solve is limited to 8 seconds."
            matters="Manual scenario analysis produces one answer. The optimizer produces the mathematically optimal answer for any budget level and allows rapid exploration of the trade-off curve — what happens to total retained impact if you move the budget slider from 80% to 75%? The answer comes back in seconds, not days. Every output is a starting point for human review, not a final decision."
            limit="The optimizer treats the impact score as ground truth. Errors in scoring — for example, a recently promoted employee whose score has not been refreshed — propagate directly into the optimization output. Any result that conflicts with manager judgment should trigger a score review, not an override of the manager." />

          <CapabilityCard
            num={3}
            title="Attrition Risk"
            pain="Flight risk is identified reactively, through exit interviews and resignation conversations, after the opportunity for retention intervention has passed."
            what="Each employee receives a risk score (0–100%) of voluntary departure. When at least 20 labelled departures are available, a gradient-boosted classifier (XGBoost with SMOTE and sigmoid calibration) produces the probability, and SHAP (SHapley Additive exPlanations) values identify the highest-contributing feature for each person. Without labelled departures, which is the case for the demo data, a documented heuristic weighs compensation against the market, performance trend, and tenure, and the drivers shown are illustrative."
            matters="An employee at 74% attrition risk still has a 26% chance of staying. The output is a triage signal for prioritizing retention conversations, compensation reviews, and role redesign — not a prediction of certainty. The SHAP top driver tells a manager which lever to pull: 'below-market compensation' calls for a different conversation than 'tenure milestone (5yr)' or 'limited growth trajectory.' Early-stage intervention is substantially cheaper than replacement."
            limit="The model is calibrated on historical departure patterns. In organizations that have undergone recent restructuring, the training signal may not reflect the current environment. Model accuracy should be evaluated against actual departure rates after each quarterly refresh." />

          <CapabilityCard
            num={4}
            title="Nexus Employee Identification"
            pain="Collaboration dependencies that sit outside the formal org chart are not visible until the employee who holds them leaves."
            what="The platform constructs a weighted collaboration graph from available connectivity data (calendar co-occurrence, communication metadata, shared project participation). Betweenness centrality — a graph theory measure of how frequently a node lies on the shortest path between other nodes — is computed for every employee. Employees with betweenness above 0.7, or combined centrality above the 85th percentile, receive the Nexus designation. Community detection (greedy modularity, or label propagation on very large graphs) independently identifies informal team clusters, which are overlaid against the formal org structure to surface misalignments."
            matters="A Nexus employee's departure does not just create a vacancy — it fragments the information flow between teams that depended on them as a connector. The Nexus badge makes this risk visible before it becomes a vacancy. In a budget simulation, retaining a Nexus employee who scores moderately on KPI metrics may still represent a higher-value decision than retaining a high-KPI employee who is structurally peripheral."
            limit="Centrality quality is a direct function of collaboration data coverage. Organizations without calendar or communication system integration will have a weaker graph that may not reflect actual information flow patterns." />

          <CapabilityCard
            num={5}
            title="Budget Forecasting and Monte Carlo Stress Testing"
            pain="Finance receives a single payroll projection number with no uncertainty range, no seasonal breakdown, and no quantification of how much the number is likely to shift under realistic attrition scenarios."
            what="A 12-month time series forecast of total payroll cost and headcount is produced using Facebook Prophet, which decomposes the historical payroll signal into trend, annual seasonality, and quarterly seasonality components. Outputs include a point forecast and 80%/95% confidence bands at the total and department levels. Separately, 2,000 Monte Carlo simulations run each employee month-by-month, drawing attrition events from individual risk scores (0.5% to 5% a month), applying salary inflation, adding replacement cost hits when employees depart, and overlaying seasonal cost effects (December +8%, June and July +2%). The model assumes no backfill. P10, P50, and P90 percentile bands emerge from the distribution of 2,000 outcomes."
            matters="The confidence interval is the analytically important output, not the point forecast. A department whose P90 monthly spend crosses the approved budget line in month 4 has a quantified risk: 1 in 10 plausible scenarios produces an overspend before the end of Q2. The Monte Carlo overspend probability — the fraction of 2,000 simulations in which spend exceeded budget in at least one month — provides a single defensible number for a contingency reserve conversation with Finance." />

          <CapabilityCard
            num={6}
            title="Strategic Workforce Planning"
            pain="Org redesign proposals are developed in presentation software without a systematic view of actual skill coverage, replacement costs by role, or the cost difference between internal development and external hire."
            what="The Future State Designer allows modeling of proposed org structures — team consolidations, new roles, reporting line changes, department transfers — with immediate recalculation of total cost impact and headcount movement. Skills Gap Analysis inventories current skill coverage across the workforce against a defined future-state requirement set and quantifies the gap by role and seniority. Build vs. Buy analysis computes the cost differential between upskilling an existing employee and making an equivalent external hire for each identified gap, factoring in ramp time and market salary premium."
            matters="Strategic planning decisions that do not incorporate actual skill inventory, replacement cost, and coverage gap data are made on assumptions that may not hold. This module connects the design decision to the cost and talent reality before the decision is finalized — not after the hiring plan has been approved and the gaps become apparent. The output is not a recommendation; it is a cost and coverage model that leadership can use to stress-test the assumptions in a proposed redesign." />

          <CapabilityCard
            num={7}
            title="Compensation Intelligence & Pay Equity"
            pain="Salary decisions are made relative to internal precedent and budget availability, not relative to market. Structural pay gaps — those not explained by role, seniority, or performance — go unmeasured until they become retention problems or compliance events."
            what="Every employee is benchmarked against a market median derived from their role, seniority band, and department. Comp-ratio (actual salary ÷ market median) places each person on a Below Market / At Market / Above Market spectrum. Within each department, an OLS regression then models salary as a function of seniority rank; the residuals identify pay gaps that cannot be explained by seniority. For below-market employees, the retention ROI calculation compares the cost of a salary correction against the estimated replacement cost if the employee departs."
            matters="Pay equity analysis surfaces structurally unexplained gaps before they escalate. The retention ROI figure gives finance a defensible basis for a targeted compensation adjustment: the cost of correction is bounded, the cost of turnover is estimated, and the comparison is visible in the same interface as the gap itself. The analysis uses synthetic proxy groups — no real demographic data is used or inferred."
            limit="Market median figures are based on synthetic salary tables keyed by role and seniority. In production, these should be replaced with actual market survey data (Radford, Mercer, Levels.fyi) for the relevant geography and industry." />

          <CapabilityCard
            num={8}
            title="Knowledge Graph & Institutional Memory"
            pain="There is no inventory of which employees hold which critical knowledge, and no mechanism to identify single points of failure before a departure makes them visible."
            what="Twenty-three knowledge domains are mapped across the workforce — ranging from legacy system architecture, production deploy runbooks, and incident response playbooks to strategic client relationships, HIPAA integration logic, and regulatory process ownership. Each domain carries a criticality weight (0–1). Every employee is assigned domains probabilistically based on their role and department. The Single-Knowledge-Holder (SKH) flag marks any domain where only one employee holds ownership. A knowledge loss score per employee sums the criticality-weighted domains that would be lost on their departure. A transfer roadmap ranks successor candidates by skill proximity, urgency, estimated transfer hours, and cost."
            matters="The knowledge graph converts an invisible organizational risk into a measurable and addressable one. An SKH designation for a domain like 'Production Deploy Runbooks' in a department with no documented succession plan is a concrete, actionable finding — not a qualitative observation. The transfer roadmap gives managers a specific starting point for knowledge distribution conversations before the risk becomes a vacancy."
            limit="Knowledge domain assignments are inferred from role and department affinity. They reflect likely ownership, not confirmed ownership. Calibration against actual employee self-assessments or manager attestation will improve signal quality." />

          <CapabilityCard
            num={9}
            title="Internal Talent Mobility"
            pain="Internal career development is managed through annual review cycles and informal conversations. The organization has no systematic view of which employees are stagnating, which roles they could grow into, and what the gap-closing cost would be."
            what="Career path suggestions are generated by computing skill-proximity between each employee's current profile and every role in the catalog. The top three lateral and upward moves are surfaced with an estimated skill gap, a development cost (at $4,000 per skill), and a projected salary change. Career stagnation detection flags employees who combine long tenure, a flat KPI trajectory over recent quarters, and below-peer-percentile compensation — a combination that correlates with elevated departure probability. Succession depth maps each leadership role against the pool of employees who are ready now, ready in six months, or ready in twelve months."
            matters="Mobility analysis shifts the retention conversation from reactive to structural. An employee flagged for stagnation is not simply a flight risk — they are someone whose current role may no longer represent appropriate scope for their tenure and performance. Knowing that a Director-level role has zero ready-now successors and one ready-in-12-months candidate is the kind of information that should drive a development investment conversation before the role becomes vacant." />

          <CapabilityCard
            num={10}
            title="Algorithmic Fairness & Bias Audit"
            pain="Model outputs that influence workforce decisions may systematically disadvantage groups defined by gender, age, or other protected characteristics, without anyone in the decision process being aware that this is happening."
            what="The fairness audit applies the EEOC 4/5ths (80%) adverse impact rule across three model outputs: impact score, attrition risk prediction, and simulated retention selection. For each (protected dimension, model output) combination, a chi-square test assesses statistical significance of group differences. A counterfactual fairness test flips each protected attribute on a sample of employees, recomputes the relevant scores, and reports the delta and 95% confidence interval. A simulation disparity analysis checks whether retaining the top-40% by impact score systematically under-selects any group."
            matters="Bias audit results do not block decisions — they inform them. A model output that fails the 4/5ths rule in a statistically significant direction is a finding that requires human review before that output is used to influence a decision. The audit surface is part of the platform, not a separate compliance process that happens after the fact. All demographic groups in the demo environment are synthetic proxies — no real demographic data is used or inferred."
            limit="Fairness analysis depends on the quality and coverage of the underlying impact score and attrition model. If the input models contain systematic errors for certain role or department clusters, those errors will propagate into the fairness output. Fixing model quality is a prerequisite for meaningful fairness interpretation." />

          <CapabilityCard
            num={11}
            title="Collaborative Decision Room"
            pain="Workforce decisions that affect multiple teams are made through a sequence of disconnected conversations, informal agreements, and presentation decks. The deliberation is not captured, conflicts between stakeholders are not formally resolved, and the final decision cannot be reconstructed or defended."
            what="A Decision Room is a structured session with a defined lifecycle: Draft → Active → Under Review → Finalized. Participants hold one of three roles — Owner, Participant, or Observer — each with scoped capabilities. When two participants mark the same employee differently (retain vs. exclude), the system detects the conflict and offers three resolution modes: last-write wins, owner decides, or a majority vote among Participants. Comment threads, proposals, and objections are attached to specific employees and preserved in a timestamped activity feed. Digital sign-off by all required participants triggers immutable finalization. The session record — every participant action, every comment, every conflict and its resolution — is retained permanently."
            matters="The Decision Room converts an informal multi-stakeholder process into a documented, auditable one. The activity log is not a byproduct — it is the primary output. A finalized session record contains everything needed to explain why a set of decisions was reached: who was in the room, what conflicts arose, how they were resolved, and who signed off." />

          <CapabilityCard
            num={12}
            title="Workforce Resilience Stress Testing"
            pain="An organization's ability to absorb the departure of key employees is assessed qualitatively and retrospectively. There is no mechanism to measure structural fragility before it is tested by an actual disruption."
            what="A six-dimension Resilience Score (0–100) is computed from skill coverage breadth, leadership succession depth, knowledge redundancy across SKH domains, collaboration network robustness, concentration of attrition risk, and team size buffer against minimum viable coverage. Five disruption scenario types can be applied: targeted departure of specific high-impact employees, a department-wide shock, competitive poaching of a role cluster, leadership vacuum from a simultaneous multi-leader departure, and a critical skill crisis. Each scenario runs a three-round cascade simulation that models which primary departures trigger secondary attrition through nexus pressure and leadership gap propagation. An intervention roadmap ranks responses by the ratio of resilience score improvement to estimated cost."
            matters="Resilience scoring gives a concrete, repeatable answer to the question 'how fragile are we?' before disruption tests the organization. The cascade amplifier analysis — which single departure would trigger the most secondary departures — identifies the specific intervention points where investment has disproportionate structural value." />

          <CapabilityCard
            num={13}
            title="Learning & Development Investment Optimizer"
            pain="L&D budget is allocated to training programs based on availability, past participation, and manager discretion rather than a systematic view of which investments would produce the highest return across the workforce."
            what="A catalog of fifteen training programs across five tracks (technical, leadership, compliance, communication, domain) defines each program's expected impact-score delta, attrition risk reduction, and proficiency gain. A per-employee learning velocity is inferred from seniority and role. An Integer Linear Programming model then assigns employees to programs — binary variables for each (employee, program) pair — to maximize total organizational return within the L&D budget ceiling. A Pareto frontier sweep shows the trade-off curve between retention investment and L&D investment as the split between them varies. Skill gap records flag any critical skill held by fewer than two employees, directly informing training prioritization."
            matters="L&D investment optimization converts a discretionary spend into a defensible allocation with a quantified expected return. The ILP result shows not just who should receive which training but what the aggregate impact-score and attrition-risk improvement looks like at any given budget level — making the conversation between HR and Finance about L&D investment one that has numbers on both sides." />

          <CapabilityCard
            num={14}
            title="Decision Narrative Engine"
            pain="Model outputs — impact scores, attrition risks, simulation results — are numbers. The conversation that needs to happen between a manager and a team member, or between an HR leader and a finance partner, requires plain language that translates those numbers into context and rationale."
            what="A local Ollama instance running mistral:7b-instruct generates plain-language explanations for four output types: an impact score explanation linking each SHAP dimension to the employee's specific profile, an attrition risk summary describing the top-contributing factors in plain terms, a three-paragraph simulation outcome narrative describing what the ILP result means for each affected team, and a manager retention conversation brief that frames a specific retention risk without exposing confidential model details. All prompts replace employee names and identifiers with anonymized role codes before reaching the LLM — zero PII is included in any prompt. A deterministic template-based fallback activates automatically when Ollama is unavailable, ensuring the endpoint always responds."
            matters="The narrative engine does not add information to the model output. It translates the same information into a form that supports a specific human conversation. A manager who sees 'attrition_risk: 78, top_driver: comp_ratio' needs different framing to have a productive conversation than one who reads 'this employee's compensation sits 18% below the estimated market rate for their role and seniority — the primary driver of their current retention risk.'"
            limit="LLM output should be reviewed before use in high-stakes conversations. The template fallback is deterministic and auditable; the Ollama output is not. In regulated environments, the deterministic fallback may be preferable to the LLM path." />

          <CapabilityCard
            num={15}
            title="Organizational Health Index"
            pain="There is no single indicator that summarizes the organization's structural health across financial, talent, knowledge, and equity dimensions simultaneously. Each function monitors its own metrics in isolation."
            what="The Organizational Health Index (OHI) is a composite score (0–100) weighted across six sub-dimensions: financial health (20%), talent risk (20%), knowledge resilience (20%), leadership pipeline depth (15%), compensation equity (15%), and collaboration density (10%). A 24-month synthetic time series with annotated organizational events provides historical context. A 6-month forward forecast extends the trend. Department-level OHI breakdowns allow cross-department comparison on each sub-dimension. A decision impact preview shows how the OHI would shift at six retention levels (50% to 100% of headcount, in steps of 10). Industry benchmark bands (P25/P50/P75) frame the score against a synthetic peer distribution."
            matters="The OHI gives leadership a single defensible starting point for a board-level conversation about organizational condition. The sub-dimension breakdown prevents that single number from obscuring meaningful variation — an organization can have a high OHI overall while showing a deteriorating leadership pipeline score, which is a materially different situation than one with uniformly balanced sub-scores. The decision impact preview makes the cost of a budget cut visible not just in dollars but in organizational health terms." />

          <CapabilityCard
            num={16}
            title="Workforce Intelligence API"
            pain="Analytics that live only inside a platform interface cannot be embedded into the BI tools, dashboards, or workflows where decisions actually happen."
            what="A versioned public REST API at /api/v1/ exposes a read-only subset of EIBO analytics — dashboard KPIs, per-employee impact scores, attrition summaries, OHI scores, and an illustrative six-month payroll projection — under Bearer token authentication. API keys carry a scope (viewer, analyst, manager, director, executive, or the demo sandbox scope); salary is shown only at manager scope and above. Raw keys are shown once at creation and never stored — only a SHA-256 hash is retained. Token-bucket rate limiting (100 req/min per key) operates in-process without requiring Redis. A webhook event system delivers HMAC-SHA256 signed payloads to registered endpoints on five event types: attrition threshold crossings, impact score updates, simulation completions, OHI alerts, and notification creation. Four embeddable Web Component widgets (no framework dependency, Shadow DOM isolation) allow any HTML page to display live EIBO data with a single script tag. A Python SDK (stdlib-only) and a JavaScript ESM SDK are included."
            matters="The API layer makes EIBO data portable without making it insecure. Salary figures are withheld from keys scoped below manager tier. The v1 forecast is a simple projection around current payroll, not the Prophet forecast. Webhook delivery logs are retained per endpoint. The sandbox key provides immediate access for integration testing without requiring a registration flow." />

          <CapabilityCard
            num={17}
            title="Real-Time Engagement Signal Monitoring"
            pain="Attrition risk models are built from HR system data that reflects formal decisions and recorded history. Behavioral disengagement — the pattern that typically precedes departure — is not captured in any structured system."
            what="Six behavioral engagement signals are tracked per employee at daily resolution across a 90-day window: calendar meeting density, cross-team interaction breadth, communication response latency, PTO utilization rate, after-hours work ratio, and collaboration network delta (7-day change in interaction breadth). An IsolationForest anomaly detector scores how far each employee's last 5 days have moved from their own 70-day baseline, counted only in the direction that signals risk; an improvement is not an anomaly, and a person's normal level (set by role and seniority) does not affect the score. Employees scoring above 0.5 are counted as anomaly alerts. A CUSUM control chart (k=0.5, h=5.0) runs on each signal after removing day-to-day persistence (AR(1) pre-whitening), and an employee is counted as a CUSUM alert when at least two signals cross. Anomaly scores are used to adjust the base attrition risk estimate — an employee's risk is increased by up to 30 percentage points. A department heatmap visualizes z-scores across all signal-department combinations. The early warning feed lists the 15 employees with the highest anomaly scores. Full 90-day signal timelines are available for individual review."
            matters="Engagement signals extend the predictive window for attrition from the quarterly model refresh cycle to a continuous, daily-resolution view. An employee whose base attrition risk is moderate but who shows a CUSUM alert on after-hours ratio and a declining collaboration network delta may be exhibiting early disengagement that warrants a proactive conversation — weeks before that pattern would appear in a formal performance review or HRIS record."
            limit="Signal generation in the demo environment uses synthetic behavioral data derived from attrition risk and org structure parameters. In production, these signals must be sourced from calendar system APIs, communication platform metadata, and identity provider activity logs. Signal quality varies substantially by the completeness of integration coverage." />
        </div>

        <div style={divider} />

        {/* ── Decision framework ── */}
        <Eyebrow>Decision Framework</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          The model informs. Every decision remains with your team.
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 14, color: '#475569', maxWidth: 680, lineHeight: 1.8, marginBottom: 28 }}>
          No output from this platform constitutes a workforce decision. Every optimization result, attrition flag, and scenario projection is a structured input to a human decision process. The override mechanism exists not as an escape valve but as a first-class feature — manager judgment that contradicts the model is captured in the Decision Room record.
        </p>
        <div style={{ display: 'flex', gap: 0 }}>
          {[
            {
              step: '01',
              title: 'Connect your data',
              body: 'The repository includes Workday, BambooHR, and generic REST connectors and a Bronze, Silver, Gold pipeline, but the web application currently runs on a seeded synthetic workforce, so no HRIS access is required to evaluate the platform.',
            },
            {
              step: '02',
              title: 'Review the baseline',
              body: 'The dashboard surfaces impact scores, attrition risk tiers, budget variance by department, Nexus employee flags, and collaboration health — all computed automatically. Impact scores come with the contribution of each of their four components, and attrition risk with its main driver.',
            },
            {
              step: '03',
              title: 'Run and override scenarios',
              body: 'Set a budget target. The optimizer returns the retention set that maximizes impact within it, in seconds. In a Decision Room, participants can mark any employee as retain or exclude; conflicts between participants are resolved by an explicit rule, and every action is kept in the session activity feed.',
            },
          ].map(({ step, title, body: b }, i) => (
            <div key={step} style={{ flex: 1, padding: '28px 32px', borderLeft: i === 0 ? '3px solid var(--gold)' : '1px solid var(--primary-10)', background: 'var(--white)', borderRadius: i === 0 ? 'var(--radius-md) 0 0 var(--radius-md)' : i === 2 ? '0 var(--radius-md) var(--radius-md) 0' : 0 }}>
              <div style={{ fontFamily: 'var(--fd)', fontSize: 32, fontWeight: 300, color: 'var(--primary-30)', marginBottom: 8 }}>{step}</div>
              <div style={{ fontFamily: 'var(--fd)', fontSize: 16, fontWeight: 400, color: 'var(--dark)', marginBottom: 10 }}>{title}</div>
              <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', lineHeight: 1.8, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>

        <div style={divider} />

        {/* ── Access and compliance ── */}
        <Eyebrow>Access Control and Audit</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Six-tier roles, append-only audit log.
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 14, color: '#475569', maxWidth: 680, lineHeight: 1.8, marginBottom: 28 }}>
          Workforce decisions carry legal and compliance weight. The six roles below are implemented in the access-control module (auth/rbac.py) with department scoping and salary masking. In this release that module is enforced by the MCP server for LLM clients and by the scope of API keys on /api/v1. The browser demo runs as a single demo user: its internal /api routes do not authenticate callers, so a production deployment must put them behind an identity provider and the access-control module first.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 28 }}>
          {[
            { role: 'Viewer',    scope: 'Own department',       perms: 'Read-only dashboard access. No simulation, no export, no salary figures.',                                                 color: 'var(--mid)' },
            { role: 'Analyst',  scope: 'Assigned departments',  perms: 'Run simulations, save scenarios, export aggregated results. Salary shown as band range. No override capability.',          color: 'var(--primary-60)' },
            { role: 'Manager',  scope: 'Own department',        perms: 'Full department access including exact salary figures. Can override model suggestions with mandatory written justification.', color: 'var(--status-blue)' },
            { role: 'Director', scope: 'Multiple departments',   perms: 'Cross-department view, strategic planning module access. Override capability across scope.',                                color: 'var(--gold)' },
            { role: 'Executive',scope: 'Org-wide',              perms: 'Full platform access excluding system administration. Can view all simulations across departments.',                        color: 'var(--status-purple)' },
            { role: 'Admin',    scope: 'System-wide',           perms: 'User provisioning, role assignment, audit log access, data pipeline controls, demo data generation.',                      color: 'var(--status-green)' },
          ].map(({ role, scope, perms, color }) => (
            <div key={role} style={{ display: 'grid', gridTemplateColumns: '110px 160px 1fr', alignItems: 'center', gap: 20, padding: '14px 20px', background: 'var(--white)', borderRadius: 8, border: '1px solid var(--primary-10)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 3, height: 24, background: color, borderRadius: 2, flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--fb)', fontSize: 11, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color }}>{role}</span>
              </div>
              <span style={{ fontFamily: 'var(--fb)', fontSize: 11, color: 'var(--mid)', fontStyle: 'italic' }}>{scope}</span>
              <span style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569' }}>{perms}</span>
            </div>
          ))}
        </div>
        <div style={{ ...card, borderLeft: '3px solid var(--primary-60)', padding: '20px 24px' }}>
          <div style={{ fontFamily: 'var(--fb)', fontSize: 9, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: 8 }}>Audit trail</div>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#334155', lineHeight: 1.8, margin: 0 }}>
            The audit module (audit/) writes append-only JSON Lines events with user, role, timestamp, and a structured detail record, and can query them by category, user, outcome, and date range; it also builds compliance reports. The MCP server audits every tool call. The web application's routes do not yet write to it. Decision Room sessions keep their own timestamped record of every action, comment, conflict, and sign-off, and a finalized session cannot be changed.
          </p>
        </div>

      </div>
    </div>
  )
}

// ── Engineering View ─────────────────────────────────────────────────────

function EngineeringView() {
  const mono: React.CSSProperties = {
    fontFamily:      'Courier New, monospace',
    fontSize:        11,
    lineHeight:      1.65,
    color:           '#1e293b',
    backgroundColor: '#f8fafc',
    border:          '1px solid #e2e8f0',
    borderRadius:    8,
    padding:         '18px 22px',
    overflowX:       'auto',
    whiteSpace:      'pre',
    marginBottom:    24,
  }

  const lbl: React.CSSProperties = {
    fontFamily:    'var(--fb)',
    fontSize:      9,
    fontWeight:    700,
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color:         'var(--mid)',
    marginBottom:  8,
    marginTop:     20,
  }

  const algCard: React.CSSProperties = {
    ...card,
    borderLeft:   '3px solid var(--primary-60)',
    marginBottom: 20,
  }

  const algTitle: React.CSSProperties = {
    fontFamily:   'var(--fd)',
    fontSize:     17,
    fontWeight:   400,
    color:        'var(--dark)',
    marginBottom: 4,
  }

  const inlineCode: React.CSSProperties = {
    fontFamily:      'Courier New, monospace',
    fontSize:        11,
    backgroundColor: '#f1f5f9',
    border:          '1px solid #e2e8f0',
    borderRadius:    3,
    padding:         '1px 5px',
    color:           '#1e293b',
  }

  return (
    <div style={body}>
      <div style={section}>

        {/* ── 1. Architecture ── */}
        <Eyebrow>System Architecture</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Synthetic org generator → service layer → FastAPI → React
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 14, color: '#475569', maxWidth: 700, lineHeight: 1.8, marginBottom: 28 }}>
          All computation is local. The web application serves every page from a seeded synthetic organization held in memory (demo_data/), through one service module per capability in backend/services/. The analytics library (models/, optimization_engine/, forecasting/, strategic_planner/) holds the full ML and ILP implementations; the API calls it for impact scoring and forecasting. A Bronze, Silver, Gold pipeline (data_pipeline/) and a PostgreSQL schema exist for real data, but they are not in the web request path yet.
        </p>

        <div style={lbl}>End-to-end data flow</div>
        <div style={mono}>{
`┌────────────────────────────────────────────────────────────────────────────┐
│  DATA SOURCES                                                              │
│  demo_data/        seeded generator, 3 scenarios × 3 sizes  ← used by web  │
│  integration_hub/  Workday · BambooHR · generic REST        ← library only │
│  data_pipeline/    Bronze → Silver → Gold, schema.sql       ← library only │
└───────────────────────────────┬────────────────────────────────────────────┘
                                │  GeneratedOrg (cached per scenario × size)
                                ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  SERVICE LAYER  (backend/services/)                                        │
│  scoring · simulation · forecast · compensation · knowledge · mobility     │
│  fairness · decision room · resilience · L&D · narrative · OHI · pulse     │
│  API keys · webhooks                                                       │
│                                                                            │
│  ANALYTICS LIBRARY  (models/ · forecasting/ · optimization_engine/)        │
│  ImpactScorer · network analysis (NetworkX) · attrition predictor          │
│  Prophet budget forecaster · Monte Carlo                                   │
└───────────────┬───────────────────────────────────────┬────────────────────┘
                │                                       │  in-process
                ▼                                       ▼
┌───────────────────────────────────────┐   ┌────────────────────────────────┐
│  FastAPI  (backend/main.py, port 8000)│   │  MCP server  (mcp_server/)     │
│  19 routers mounted under /api        │   │  13 read-only tools            │
│  /api/*: demo routes, no auth         │   │  RBAC scope + salary masking   │
│  /api/v1: Bearer API keys, token-     │   │  every call audited            │
│  bucket rate limit, signed webhooks   │   │  stdio or HTTP (default 8790)  │
└───────────────┬───────────────────────┘   └────────────────────────────────┘
                │  JSON over HTTP
                ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  React 18 + TypeScript  (frontend/src/ — Vite dev server, port 3000)       │
│  19 pages · Zustand demoStore · hand-coded SVG charts · inline styles      │
└────────────────────────────────────────────────────────────────────────────┘

Persistence in this release: decision_rooms.json (Decision Room sessions),
audit_logs/audit.jsonl (audit module), PostgreSQL schema for the pipeline.
Optional local Ollama (mistral:7b-instruct) for narratives, with a deterministic
template fallback. Outbound calls: registered webhook URLs and local Ollama only.`
        }</div>

        <div style={lbl}>Repository layout (abridged)</div>
        <div style={mono}>{
`eibo/
├── backend/
│   ├── main.py                        # FastAPI app, CORS, 19 router registrations
│   ├── routers/                       # one file per capability, plus v1 / api_keys / webhooks
│   └── services/
│       ├── data_service.py            # org cache, dashboard, simulation (ILP), forecast
│       ├── scoring.py                 # shared impact scoring (calls models/)
│       ├── compensation_service.py    # comp-ratio, OLS-adjusted gaps, retention ROI
│       ├── knowledge_service.py       # SKH detection, 23 domains, transfer roadmap
│       ├── mobility_service.py        # career paths, stagnation, succession depth
│       ├── fairness_service.py        # EEOC 4/5ths, chi-square, counterfactual
│       ├── decision_room_service.py   # session lifecycle, conflict resolution
│       ├── resilience_service.py      # 6-dim score, cascade simulation
│       ├── ld_service.py              # ILP training allocation, Pareto sweep
│       ├── narrative_service.py       # Ollama wrapper + deterministic fallback
│       ├── ohi_service.py             # 6-dimension OHI, 24-month series
│       ├── pulse_service.py           # IsolationForest + CUSUM + 6-signal series
│       ├── api_key_service.py         # SHA-256 hashing, token-bucket rate limiting
│       └── webhook_service.py         # HMAC-SHA256 signing, async delivery
├── models/ forecasting/ optimization_engine/ strategic_planner/   # analytics library
├── auth/ audit/ notifications/ workflows/ integration_hub/ health/ # enterprise modules
├── data_pipeline/                     # Bronze → Silver → Gold, schema.sql
├── mcp_server/                        # MCP server for LLM clients
├── sdk/
│   ├── python/eibo_client.py          # stdlib-only client
│   └── js/eibo-client.js              # ESM client
└── frontend/src/
    ├── App.tsx                        # page union type + routing switch
    ├── pages/                         # 19 pages
    ├── components/Nav.tsx             # grouped navigation
    ├── services/api.ts                # typed fetch wrappers
    └── stores/demoStore.ts            # Zustand: scenario, size, demo flag`
        }</div>

        <div style={divider} />

        {/* ── 2. Technology stack ── */}
        <Eyebrow>Technology Stack</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Dependency choices and rationale
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', maxWidth: 700, lineHeight: 1.8, marginBottom: 24 }}>
          Every dependency is open source with a permissive or LGPL licence. No paid APIs or SaaS services are called at runtime.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {[
            { layer: 'Runtime',        pkg: 'Python 3.11',                  why: 'Backend image is python:3.11-slim; CI runs the test suite on it.' },
            { layer: 'API',            pkg: 'FastAPI ≥ 0.135 + uvicorn',     why: 'ASGI; Pydantic models validate every request (scenario A/B/C, size small/medium/large); auto OpenAPI docs.' },
            { layer: 'Frontend',       pkg: 'React 18 + TypeScript 5.5',     why: 'tsc --noEmit runs in CI; the production build runs tsc before vite build.' },
            { layer: 'Build',          pkg: 'Vite 5',                        why: 'ESM-native dev server; /api proxied to the backend on port 8000.' },
            { layer: 'State',          pkg: 'Zustand 4',                     why: 'One flat store (demoStore: scenario, size, demo flag). No Redux, no context providers.' },
            { layer: 'OLAP',           pkg: 'DuckDB ≥ 0.10',                 why: 'Used by the Gold layer of the data pipeline (data_pipeline/gold_aggregate.py). Not in the web request path.' },
            { layer: 'Persistence',    pkg: 'PostgreSQL 16 + psycopg2',      why: 'Schema for the pipeline tables and an audit_log table (data_pipeline/schema.sql). Decision Rooms are stored in a JSON file.' },
            { layer: 'Optimisation',   pkg: 'PuLP 2.x + CBC solver',         why: 'Open-source ILP. The simulation solve is time-limited to 8 seconds; a greedy heuristic is used only if PuLP is not installed.' },
            { layer: 'ML',             pkg: 'XGBoost ≥ 2.0 + scikit-learn',  why: 'Attrition classifier with SMOTE (imbalanced-learn), trained only when at least 20 labelled departures exist.' },
            { layer: 'Explainability', pkg: 'SHAP ≥ 0.44',                   why: 'TreeExplainer for the trained XGBoost model. In heuristic mode the drivers are illustrative.' },
            { layer: 'Forecasting',    pkg: 'Prophet ≥ 1.1',                 why: 'Yearly seasonality plus a custom quarterly term. NumPy polyfit fallback when Prophet is unavailable or fails.' },
            { layer: 'Simulation',     pkg: 'NumPy',                         why: 'Vectorised Monte Carlo: 2,000 paths × employees × 12 months. Pulse signal array (90 × N × 6) also vectorised.' },
            { layer: 'Graph',          pkg: 'NetworkX ≥ 3.2',                why: 'Betweenness centrality via Brandes algorithm O(VE). Communities by NetworkX greedy modularity (label propagation above 1,000 people); no python-louvain dependency.' },
            { layer: 'Anomaly',        pkg: 'scikit-learn IsolationForest',  why: 'Pulse monitoring: scores each person\'s drift from their own baseline; decision_function inverted to a [0,1] anomaly score. (pyod is listed in requirements.txt but not used.)' },
            { layer: 'Statistics',     pkg: 'SciPy ≥ 1.12',                  why: 'Chi-square (chi2_contingency) for EEOC disparate-impact significance. Pay-equity OLS uses numpy lstsq.' },
            { layer: 'Local LLM',      pkg: 'Ollama (mistral:7b-instruct)',   why: 'Decision narrative generation; model name configurable (OLLAMA_MODEL). 30s timeout; deterministic template fallback if unavailable. No cloud API.' },
            { layer: 'HTTP client',    pkg: 'httpx ≥ 0.27',                  why: 'Async webhook delivery.' },
            { layer: 'Access control', pkg: 'auth/rbac.py',                  why: 'Six-tier role model with department scope and salary masking. API keys are random tokens stored as SHA-256 hashes. No JWT or password hashing in this release.' },
            { layer: 'Containers',     pkg: 'Docker Compose',                why: 'postgres, backend and frontend (nginx) services, plus an optional pgAdmin under the dev profile.' },
          ].map(({ layer, pkg, why }) => (
            <div key={layer} style={{ display: 'grid', gridTemplateColumns: '120px 240px 1fr', gap: 16, padding: '11px 18px', background: 'var(--white)', borderRadius: 6, border: '1px solid var(--primary-10)', alignItems: 'start' }}>
              <span style={{ fontFamily: 'var(--fb)', fontSize: 9, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--mid)', paddingTop: 2 }}>{layer}</span>
              <span style={{ fontFamily: 'Courier New, monospace', fontSize: 12, color: '#003366', fontWeight: 600 }}>{pkg}</span>
              <span style={{ fontFamily: 'var(--fb)', fontSize: 12, color: '#475569', lineHeight: 1.65 }}>{why}</span>
            </div>
          ))}
        </div>

        <div style={divider} />

        {/* ── 3. Algorithms ── */}
        <Eyebrow>Algorithms</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 32 }}>
          Twelve computation stages — formulas and implementation parameters
        </h2>

        {/* 3a: Impact Score */}
        <div style={algCard}>
          <div style={algTitle}>1 — Impact Score  (backend/models/impact_scorer.py)</div>
          <div style={lbl}>Composite formula</div>
          <div style={mono}>{
`impact_score_i = 100 × (0.40 × kpi_i + 0.30 × network_i + 0.20 × skills_i + 0.10 × cost_i)

kpi_i      = 0.65 × (latest_kpi − 1) / 4  +  0.35 × sigmoid(10 × kpi_trend_i)      KPI scale 1–5
network_i  = combined centrality ∈ [0, 1]   (degree, betweenness, eigenvector, PageRank)
skills_i   = 0.65 × skill_criticality_i  +  0.35 × knowledge_uniqueness_i
cost_i     = 1.30 × salary_i / department_median_salary, divided by the organization maximum

The weights are module constants (_W_KPI, _W_NETWORK, _W_SKILLS, _W_COST).
The web app computes the scores once per (scenario, size) and caches them.`
          }</div>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', lineHeight: 1.75, margin: '4px 0 0' }}>
            The cost component is a replacement-cost factor: salary relative to the department median, so that people who are expensive to replace within their department score higher. A $140K employee at impact score 88 and a $95K employee at impact score 31 are not equivalent budget line items even though the salary gap suggests otherwise — the score makes the cost-versus-structural-value trade-off explicit at the individual level.
          </p>
        </div>

        {/* 3b: ILP */}
        <div style={algCard}>
          <div style={algTitle}>2 — Budget Optimisation — Integer Linear Programme  (backend/services/data_service.py)</div>
          <div style={lbl}>Complete PuLP / CBC formulation</div>
          <div style={mono}>{
`Variables:  x_i ∈ {0, 1}  for each employee i  (1 = retained in simulation)

Maximise:   Σ_i  (impact_percentile_i − λ) · x_i
            impact_percentile_i ∈ [0, 100], ranked over the whole organization
            λ = headcount cost per person kept, default 10 (same units as the percentile)

Subject to:
  [Budget]       Σ_i  cost_i · x_i  ≤  budget_pct × current total budget
  [Leadership]   ∀ team t with an available leader:  Σ_{i ∈ t, leader}  x_i  ≥  1     (toggle)
  [Skill cover]  ∀ critical skill s with an available holder:  Σ_{i has s}  x_i  ≥  1   (toggle)
  [Force-keep]   ∀ i ∈ force_retain:  x_i = 1
  [Force-out]    ∀ i ∈ exclude:       x_i = 0

Solver: CBC (COIN-OR Branch and Cut) through PuLP, timeLimit = 8 s per solve
If constraints cannot all be met, the response says which ones conflict.
If PuLP is not installed, a greedy heuristic is used instead.`
          }</div>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', lineHeight: 1.75, margin: '4px 0 0' }}>
            Maximising rank percentiles rather than raw scores keeps the objective from favouring whoever has the highest absolute score, and the fixed cost per person means a person ranked below the headcount cost is kept only when a constraint or an override requires it, even if budget remains. Force-keep and force-exclude encode manager overrides.
          </p>
        </div>

        {/* 3c: Attrition */}
        <div style={algCard}>
          <div style={algTitle}>3 — Attrition Risk Classifier  (models/attrition_predictor.py)</div>
          <div style={lbl}>Training pipeline</div>
          <div style={mono}>{
`Mode selection:
  ≥ 20 labelled departures  →  trained mode (steps below)
  otherwise                 →  documented heuristic: weights on compensation versus peers,
                               KPI trend (0.25), tenure (0.15) and related terms.
  The demo data has no labelled departures, so the web app runs the heuristic and
  the drivers it shows are illustrative.

Trained mode:
1. Inputs: employee table, performance history, network centrality, impact scores
2. Class imbalance: SMOTE on the training data, k_neighbors = min(5, positives − 1)
3. Classifier: XGBoost
     n_estimators=150, max_depth=4, learning_rate=0.1
4. Calibration: CalibratedClassifierCV(method="sigmoid", cv=3)   ← Platt scaling
5. Explainability: SHAP TreeExplainer
     top_driver_i = argmax |shap_values[i]|
6. Cross-validated ROC-AUC is reported with the fitted model (0.0 in heuristic mode)

Output: attrition risk per employee (calibrated probability in trained mode)`
          }</div>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', lineHeight: 1.75, margin: '4px 0 0' }}>
            Nothing in the repository schedules retraining; the model is fitted when it is called with labelled data. Calibration quality should be validated against observed departure rates after each fit; the Platt scaler can drift if the base attrition rate shifts substantially due to restructuring or labour market conditions.
          </p>
        </div>

        {/* 3d: Graph */}
        <div style={algCard}>
          <div style={algTitle}>4 — Graph Analysis — Betweenness Centrality + Communities  (models/network_analysis.py)</div>
          <div style={lbl}>Betweenness centrality (Brandes, 2001)</div>
          <div style={mono}>{
`C_B(v) = Σ_{s ≠ v ≠ t}  σ(s,t|v) / σ(s,t)

  σ(s,t)    = total shortest paths from node s to node t
  σ(s,t|v)  = shortest paths from s to t that pass through v

Implementation: NetworkX betweenness_centrality(G, normalized=True, weight='weight')
Complexity: O(VE) via Brandes, exact up to 1,000 people; above that, sampled
            with k = 200 pivot nodes (exact took ~4.5 min on a 5,000-person graph)
Edge weight: interaction_weight; when a pair appears in several rows, the maximum is kept

Centralities are normalised to [0, 1]. Nexus rule:
  betweenness > 0.70  OR  combined centrality >= 85th percentile  →  is_nexus = True
  (the percentile rule needs at least 5 employees)

Community detection (NetworkX):
  < 1,000 people:  greedy modularity maximisation  (nx.community.greedy_modularity_communities)
  ≥ 1,000 people:  label propagation, O(n + m)     (nx.community.label_propagation_communities)
  Modularity  Q = Σ_c [ L_c/m − (d_c / 2m)² ]
    L_c  = edges within community c
    d_c  = sum of degrees of nodes in c
    m    = total edges in graph
  Communities overlaid against formal org structure
  Employees whose community ≠ formal department are flagged for review`
          }</div>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', lineHeight: 1.75, margin: '4px 0 0' }}>
            Graph quality is a direct function of collaboration data coverage. The demo generator produces a synthetic collaboration graph; a real deployment must supply calendar or communication metadata, and centrality is only as good as that input.
          </p>
        </div>

        {/* 3e: Prophet */}
        <div style={algCard}>
          <div style={algTitle}>5 — Budget Forecasting — Facebook Prophet  (forecasting/budget_forecaster.py)</div>
          <div style={lbl}>Decomposition model</div>
          <div style={mono}>{
`y(t) = trend(t) + seasonality_yearly(t) + seasonality_quarterly(t) + ε(t)

Prophet(yearly_seasonality=True, weekly_seasonality=False, daily_seasonality=False,
        interval_width=0.80, uncertainty_samples=500)
add_seasonality("quarterly", period=91.25, fourier_order=5)     ← custom term
fit(iter=300)

Uncertainty bands:
  80% CI:  yhat_lower_80 / yhat_upper_80   Prophet's interval
  95% CI:  yhat_lower_95 / yhat_upper_95   2.5th / 97.5th percentiles of predictive samples

Input:    monthly payroll history  →  forward forecast (forecast_months, default 12)
          Run separately per department and for the organization total
Fallback: numpy.polyfit(degree=1) when Prophet is unavailable or fails;
          bands are then ±1.28σ (80%) and ±1.96σ (95%) of the residuals`
          }</div>
        </div>

        {/* 3f: Monte Carlo */}
        <div style={algCard}>
          <div style={algTitle}>6 — Monte Carlo Stress Test  (forecasting/monte_carlo.py)</div>
          <div style={lbl}>Simulation parameters</div>
          <div style={mono}>{
`n_simulations = 2,000  (each is an independent 12-month path)

Per simulation k, per employee i, per month m:
  departs_ikm  =  U(0,1) < p_i                    ← monthly departure probability
  p_i = 0.005 + 0.045 × attrition_risk_i / 100    ← 0.5% to 5% a month
  A departed employee costs nothing in later months (no backfill is modelled).

Cost inputs are MONTHLY (annual salary / 12):
  spend_km = Σ_i monthly_cost_i × inflation_m × noise_ikm × (still employed)  +  replacement_km
  inflation_m:   3% a year, compounded monthly
  noise_ikm:     N(1, 0.01) per employee per month
  replacement:   departures this month × average annual cost × 0.25
                 (replacement_cost_multiplier)
  seasonality by calendar month:  December × 1.08,  June and July × 1.02

Output across the 2,000 paths:
  P10, P50, P90 and mean per month  ·  budget line  ·  overspend probability
  (fraction of paths with spend above budget in at least one month)

Implementation: vectorised NumPy, draws of shape (n_simulations, 12, n_employees)`
          }</div>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', lineHeight: 1.75, margin: '4px 0 0' }}>
            The 0.25 replacement multiplier is conservative; literature estimates range from 0.5× (entry-level) to 2× (senior/specialist). Adjust <code style={inlineCode}>replacement_cost_multiplier</code> before production deployment. The overspend probability — the fraction of 2,000 simulations where cost exceeds budget in at least one month — is the single most actionable output for a contingency reserve conversation with Finance.
          </p>
        </div>

        {/* 7: Pay Equity OLS */}
        <div style={algCard}>
          <div style={algTitle}>7 — Pay Equity Regression  (backend/services/compensation_service.py)</div>
          <div style={lbl}>OLS model and residual interpretation</div>
          <div style={mono}>{
`Within each department:   salary_i = β₀ + β₁·seniority_rank_i + ε_i      (numpy lstsq)

  seniority_rank:   junior=0, mid=1, senior=2, lead=3, director=4, exec=5
  ε_i (residual):   salary variation unexplained by seniority in the department
  The adjusted gap compares residuals between the synthetic proxy groups.

comp_ratio_i = salary_i / market_median(dept_i, seniority_i)
  Below Market  if comp_ratio_i < 0.85
  At Market     if 0.85 ≤ comp_ratio_i ≤ 1.15
  Above Market  if comp_ratio_i > 1.15

Retention ROI (employees meaningfully below market):
  replacement_cost_i  = salary_i × 0.50   (benchmark)
  correction_cost_i   = market_median_i − salary_i
  roi_i               = replacement_cost_i / correction_cost_i

Residual ε_i > 0 → paid above expectation for the cohort
Residual ε_i < 0 → paid below expectation for the cohort (structural gap candidate)`
          }</div>
        </div>

        {/* 8: IsolationForest + CUSUM */}
        <div style={algCard}>
          <div style={algTitle}>8 — Engagement Anomaly Detection  (backend/services/pulse_service.py)</div>
          <div style={lbl}>IsolationForest + CUSUM control chart</div>
          <div style={mono}>{
`Signal array shape: (90 days, N employees, 6 signals)
  s₀  calendar_density_7d        meetings/week
  s₁  cross_team_interaction_7d  unique cross-dept contacts/week
  s₂  response_latency_trend     normalised latency score ∈ [0, 2.5]
  s₃  pto_utilization_rate       fraction of entitled PTO taken ∈ [0, 1]
  s₄  after_hours_ratio          fraction of activity outside 08:00–18:00 ∈ [0, 0.9]
  s₅  collaboration_network_delta 7-day change in unique contacts ∈ [−1.8, 0.3]

IsolationForest  (sklearn.ensemble.IsolationForest)
  Input:    drift features — shape (N, 6), one per employee per signal:
            d_ij = max(0, risk_sign_j × (mean(last 5 days) − mean(baseline)) / std(baseline))
            baseline = days 0–69 of the same person; risk_sign = (−, −, +, +, +, −)
            An improvement gives 0; the person's level does not enter the score
  params:   n_estimators=100, random_state=42
  Output:   decision_function(X) → raw scores → inverted to anomaly_score ∈ [0, 1]
            score = (raw.max() − raw) / (raw.max() − raw.min())
  Alert:    anomaly_score > 0.5

CUSUM control chart  (vectorised NumPy)
  Pre-whitening: AR(1) fitted per series on the baseline, φ ∈ [0, 0.95]
           z_t = (e_t − φ·e_{t−1}) / σ_baseline   e_t = value − baseline mean
  params:  k = 0.5  (allowance — half the expected shift magnitude)
           h = 5.0  (decision threshold — triggers alert after sustained drift)
  Upper CUSUM:  S⁺_t = max(0, S⁺_{t-1} + z_t − k)   alert if S⁺_t > h
  Lower CUSUM:  S⁻_t = max(0, S⁻_{t-1} − z_t − k)   alert if S⁻_t > h
  Alert direction per signal: s₁,s₅ → low; s₂,s₄ → high; s₀,s₃ → both
  Employee alert: at least 2 signals cross

Adjusted attrition risk:
  adjusted_risk_i = clamp(base_risk_i + anomaly_score_i × 0.30, 0, 1)`
          }</div>
        </div>

        {/* 9: EEOC Fairness */}
        <div style={algCard}>
          <div style={algTitle}>9 — Algorithmic Fairness Audit  (backend/services/fairness_service.py)</div>
          <div style={lbl}>EEOC 4/5ths rule and chi-square significance test</div>
          <div style={mono}>{
`EEOC 4/5ths (80%) adverse impact rule:
  For each (protected group g, model output m):
    selection_rate_g  = P(top 40% by the model output | group_i = g)
    reference_rate    = max selection rate across all groups
    impact_ratio_g    = selection_rate_g / reference_rate
    adverse_impact    = impact_ratio_g < 0.80

Chi-square significance test  (scipy.stats.chi2_contingency):
  Contingency table:  rows = [above threshold, below threshold]
                      cols = [group g, all other groups]
  α = 0.05; p < α → statistically significant disparity

Counterfactual fairness test:
  For each protected attribute a, on a sample of 30 employees (seeded):
    flip attribute a on employee i → recompute model score
    Δscore_i = score(flipped) − score(original)
    Report: mean(Δscore), 95% CI = mean ± 1.96 × standard error
    Counted as fair if the CI contains 0 or |mean(Δscore)| < 0.5 points
    (the scores do not use protected attributes as inputs, so Δ is 0 by construction)

Model outputs audited:  impact_score · attrition_risk · simulated_retention_selection
Protected dimensions:   gender · age_bracket · ethnicity_proxy
All groups are synthetic proxies — no real demographic data used or inferred`
          }</div>
        </div>

        {/* 10: L&D ILP */}
        <div style={algCard}>
          <div style={algTitle}>10 — L&D Budget ILP  (backend/services/ld_service.py)</div>
          <div style={lbl}>PuLP formulation — employee × program binary assignment</div>
          <div style={mono}>{
`Variables:  y_{i,t} ∈ {0, 1}  — 1 if employee i is assigned to program t

Maximise:   Σ_{i,t}  y_{i,t} · [ 0.7 · Δimpact_{i,t} + 8 · Δattrition_{i,t} ]

Subject to:
  [Budget]      Σ_{i,t}  y_{i,t} · cost_t  ≤  ld_budget
  [Per person]  ∀ i:  Σ_t  y_{i,t}  ≤  max_per_employee
  [Gaps]        ∀ program t that closes a critical skill gap:  Σ_i y_{i,t} ≥ 1   (optional)

learning_velocity_i by seniority (plus seeded noise, clipped to 0.3–1.0):
  junior 0.85 · mid 0.90 · senior 0.80 · lead 0.72 · director 0.65 · exec 0.55
Catalog: 15 programs in 5 tracks, each with cost, duration, proficiency gain and capacity

Pareto sweep: splits a total budget between retention and L&D and
              reports the frontier of (retention score, L&D return)`
          }</div>
        </div>

        {/* 11: Knowledge SKH */}
        <div style={algCard}>
          <div style={algTitle}>11 — Knowledge Loss Score  (backend/services/knowledge_service.py)</div>
          <div style={lbl}>Weighted domain criticality and single-holder detection</div>
          <div style={mono}>{
`23 knowledge domains, each with criticality c_d ∈ [0, 1]
  Examples:  legacy_system_arch=0.95, hipaa_integration=0.90,
             production_runbooks=0.88, client_relationships=0.85

Ownership: each employee owns domain d with a higher probability when the
  employee's department is in the domain's affinity set; proficiency is drawn
  around a base set by seniority.  "Qualified" = proficiency above a threshold.

Single-Knowledge-Holder (SKH):
  skh_flag_d = (number of qualified holders of d == 1)

knowledge_loss_score_i = Σ_{d owned by i}  c_d × max(0, 1 − coverage_after_d)
  coverage_after_d = min(other qualified holders of d / full_coverage, 1)
  Normalised to 0–100 across the organization

Transfer roadmap: the 20 domains with the highest concentration risk;
  estimated transfer time = proficiency gap × 3 months`
          }</div>
        </div>

        {/* 12: OHI */}
        <div style={algCard}>
          <div style={algTitle}>12 — Organizational Health Index  (backend/services/ohi_service.py)</div>
          <div style={lbl}>Six-dimension weighted composite with forecast</div>
          <div style={mono}>{
`OHI = Σ_d  weight_d × sub_score_d   ∈ [0, 100]

  financial_health       20%    cost efficiency 45% + budget predictability 35% + benefits 20%
  talent_risk            20%    built from the share of people with attrition risk ≥ 0.6
  knowledge_resilience   20%
  leadership_pipeline    15%
  compensation_equity    15%
  collaboration_density  10%    nexus, team, department and span-of-control components
  (the component formulas are in backend/services/ohi_service.py)

24-month series:   synthetic biased random walk around the current OHI, with annotated events
6-month forecast:  extrapolates the recent slope, with widening uncertainty
Industry benchmarks: synthetic P25 / P50 / P75 peer distribution

Decision impact preview:
  For retention levels 50%, 60%, …, 100% of headcount, keep the top people by impact score,
  recompute the OHI, and report the change relative to baseline`
          }</div>
        </div>

        <div style={divider} />

        {/* ── 4. API Endpoints ── */}
        <Eyebrow>API Endpoints</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          All routes — method, path, minimum role, response shape
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', maxWidth: 700, lineHeight: 1.8, marginBottom: 24 }}>
          Internal API prefixed <code style={inlineCode}>/api</code> — open in this demo release (no authentication). Public API at <code style={inlineCode}>/api/v1/</code> — Bearer token (scoped API key). Data routes take <code style={inlineCode}>scenario</code> (A/B/C) and <code style={inlineCode}>size</code> (small/medium/large) query params.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {[
            { method: 'GET',  path: '/api/dashboard',                 role: 'Open',     desc: 'Impact scores, attrition risk, budget vs actual, Nexus flags for every employee' },
            { method: 'POST', path: '/api/simulate',                  role: 'Open',     desc: 'Body: {budget_pct, force_retain[], exclude[], leadership_constraint, skills_constraint, headcount_cost} → retained set, constraints, objective' },
            { method: 'GET',  path: '/api/predictive/attrition',      role: 'Open',     desc: 'Attrition risk per employee with its main driver (illustrative in heuristic mode)' },
            { method: 'GET',  path: '/api/forecast/budget',           role: 'Open',     desc: 'Prophet forecast with 80/95% bands, per department and total' },
            { method: 'GET',  path: '/api/forecast/montecarlo',       role: 'Open',     desc: 'Monte Carlo fan chart: P10/P50/P90 × 12 months + overspend probability' },
            { method: 'GET',  path: '/api/compensation',              role: 'Open',     desc: 'Comp-ratio, OLS-adjusted pay gaps, retention ROI, department scorecards' },
            { method: 'GET',  path: '/api/knowledge',                 role: 'Open',     desc: 'Knowledge domain map, SKH flags, knowledge loss score, transfer roadmap' },
            { method: 'GET',  path: '/api/mobility',                  role: 'Open',     desc: 'Career path suggestions, stagnation flags, succession depth' },
            { method: 'GET',  path: '/api/fairness',                  role: 'Open',     desc: 'EEOC 4/5ths results, chi-square p-values, counterfactual deltas' },
            { method: 'GET',  path: '/api/decision-room/sessions',    role: 'Open',     desc: 'Sessions with lifecycle state, participants, overrides, conflicts and activity feed (more routes under /sessions/{id}/…)' },
            { method: 'POST', path: '/api/decision-room/sessions',    role: 'Open',     desc: 'Create a session in Draft state' },
            { method: 'GET',  path: '/api/resilience',                role: 'Open',     desc: '6-dimension resilience score; POST /api/resilience/scenario runs a disruption cascade' },
            { method: 'GET',  path: '/api/ld',                        role: 'Open',     desc: 'Training catalog, skill gaps, ILP allocation; POST /api/ld/optimize and /api/ld/pareto' },
            { method: 'POST', path: '/api/narrative/impact',          role: 'Open',     desc: 'LLM or template explanation of an employee\'s impact score (also /attrition, /simulation, /brief)' },
            { method: 'GET',  path: '/api/ohi',                       role: 'Open',     desc: 'OHI score, 6 sub-dimensions, 24-month series, forecast, benchmark bands; POST /api/ohi/preview' },
            { method: 'GET',  path: '/api/pulse',                     role: 'Open',     desc: 'Signal heatmap, early warning feed, 90-day timelines, team cohesion' },
            { method: 'GET',  path: '/api/notifications',             role: 'Open',     desc: 'Active alerts: attrition spikes, budget overruns, threshold breaches' },
            { method: 'POST', path: '/api/admin/demo/reset',          role: 'Open',     desc: 'Reset demo data (also /admin/demo/generate)' },
            { method: 'GET',  path: '/api/v1/health',                 role: 'None',     desc: 'Service health — no auth required' },
            { method: 'GET',  path: '/api/v1/dashboard',              role: 'Bearer',   desc: 'KPI summary — salary gated by key scope (manager and above)' },
            { method: 'GET',  path: '/api/v1/impact',                 role: 'Bearer',   desc: 'Per-employee impact scores — salary withheld below manager scope' },
            { method: 'GET',  path: '/api/v1/attrition-summary',      role: 'Bearer',   desc: 'Attrition risk distribution by tier and department' },
            { method: 'GET',  path: '/api/v1/ohi',                    role: 'Bearer',   desc: 'OHI score and 6-dimension breakdown' },
            { method: 'GET',  path: '/api/v1/forecast',               role: 'Bearer',   desc: 'Illustrative 6-month projection around current payroll with a fixed ±6% band; not the Prophet forecast' },
            { method: 'GET',  path: '/api/v1/api-keys/sandbox',       role: 'None',     desc: 'Returns the demo sandbox key — immediate integration testing, no registration' },
            { method: 'POST', path: '/api/v1/api-keys',               role: 'None',     desc: 'Create a scoped API key — raw key returned once, SHA-256 hash stored' },
            { method: 'POST', path: '/api/v1/webhooks',               role: 'None',     desc: 'Register a webhook endpoint for one or more event types — secret returned once' },
            { method: 'POST', path: '/api/v1/webhooks/{id}/test',     role: 'None',   desc: 'Send a test delivery to the endpoint; response includes status and latency' },
          ].map(({ method, path, role, desc }) => (
            <div key={path + method} style={{ display: 'grid', gridTemplateColumns: '58px 280px 1fr', gap: 16, padding: '11px 16px', background: 'var(--white)', borderRadius: 6, border: '1px solid var(--primary-10)', alignItems: 'start' }}>
              <span style={{ fontFamily: 'Courier New, monospace', fontSize: 10, fontWeight: 700, color: method === 'GET' ? '#1d4ed8' : '#6d28d9', backgroundColor: method === 'GET' ? '#eff6ff' : '#f5f3ff', padding: '2px 6px', borderRadius: 3, whiteSpace: 'nowrap', display: 'inline-block' }}>{method}</span>
              <span style={{ fontFamily: 'Courier New, monospace', fontSize: 11, color: '#1e293b' }}>{path}</span>
              <span style={{ fontFamily: 'var(--fb)', fontSize: 12, color: '#475569', lineHeight: 1.6 }}><strong style={{ color: 'var(--mid)' }}>{role}</strong> — {desc}</span>
            </div>
          ))}
        </div>

        <div style={divider} />

        {/* ── 5. Data schema ── */}
        <Eyebrow>Data Schema</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Pipeline schema (data_pipeline/schema.sql)
        </h2>
        <div style={mono}>{
`PostgreSQL tables defined for the Bronze → Silver → Gold pipeline.
The web application does not read them yet: it serves a seeded synthetic organization.

dim_employee      employee_id, full_name, email, role_title, seniority_level, department,
                  team_id, manager_id, hire_date, annual_salary, annual_benefits, is_active,
                  location, scenario_id, org_size
dim_team          team_id, team_name, department, cost_center, parent_team_id, manager_id,
                  annual_budget, scenario_id, org_size
skills            skill_id, skill_name, category, is_critical, market_scarcity
employee_skills   employee_id, skill_id, proficiency, is_primary
fact_performance  employee_id, review_date, review_period, kpi_score, goals_met_pct,
                  manager_rating, peer_rating
fact_budget       team_id, fiscal_period, period_start, period_end, budgeted_amount,
                  actual_amount, headcount_plan, headcount_actual
fact_collaboration  source_id, target_id, relationship_type, interaction_weight, period
demo_organizations  org_id, scenario_id, org_size, org_name, industry, total_employees, annual_budget
audit_log         log_id, event_type, actor_id, resource_type, resource_id, payload (JSONB),
                  ip_address, created_at

The Gold layer (data_pipeline/gold_aggregate.py) builds aggregates in DuckDB.
Impact score, attrition risk and community labels are computed by the analytics
library at request time and are not stored columns.`
        }</div>

        <div style={divider} />

        {/* ── 6. Performance ── */}
        <Eyebrow>Performance Targets</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 24 }}>
          Limits, timeouts and measured figures
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { metric: '8 s',       label: 'Time limit per retention ILP solve · CBC' },
            { metric: '~4.5 min',  label: 'Exact betweenness on a 5,000-node graph; above 1,000 people it is sampled with 200 pivot nodes (100 pivots kept a 0.91 rank correlation on the 500-person demo org)' },
            { metric: '2,000',     label: 'Monte Carlo paths per run · 12 months · per-employee monthly draws' },
            { metric: '90 × N × 6',label: 'Pulse signal array: days × employees × signals · vectorised NumPy' },
            { metric: '30 s',      label: 'Ollama hard timeout · deterministic template fallback afterwards' },
            { metric: '100 req/min',label: 'API v1 rate limit · token bucket per key · in-process, no Redis' },
            { metric: '≥ 55%',     label: 'Test coverage floor enforced in CI (the suite is at about 73%)' },
          ].map(({ metric, label }) => (
            <div key={metric} style={{ ...card }}>
              <div style={{ fontFamily: 'var(--fd)', fontSize: 24, fontWeight: 300, color: 'var(--primary)', lineHeight: 1, marginBottom: 8 }}>{metric}</div>
              <div style={{ fontFamily: 'var(--fb)', fontSize: 11, color: 'var(--mid)', lineHeight: 1.55 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={divider} />

        {/* ── 7. Security ── */}
        <Eyebrow>Security Architecture</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Local-only processing; access control as it stands in this release
        </h2>
        <p style={{ fontFamily: 'var(--fb)', fontSize: 13, color: '#475569', maxWidth: 700, lineHeight: 1.8, marginBottom: 24 }}>
          Nothing leaves the infrastructure the organization controls. Access control is implemented in a library module and enforced on the MCP server and the public API v1; the browser demo's internal routes are open and must be put behind an identity provider before any real deployment.
        </p>
        <div style={mono}>{
`Enforced today
  /api/v1/*      Bearer API key  eibo_<scope>_<token>; only the SHA-256 hash is stored
                 salary fields only for manager scope and above; 100 requests/min per key
  Webhooks       HMAC-SHA256 signed payloads; destination URLs checked against
                 private and loopback addresses before delivery
  MCP server     role scope and salary masking from auth/rbac.py; employee names
                 redacted by default; every tool call written to the audit log
  Decision Room  a finalized session cannot be changed
  Outbound       registered webhook URLs and a local Ollama only; no cloud APIs

Not enforced in the browser demo
  /api/*         no authentication; the web app runs as a single demo user
  Audit          web routes do not write to audit/ (the module, its query and report
                 functions exist and the MCP server uses them)
  Passwords, sessions and JWT are not implemented

Before production
  Put /api/* behind an identity provider, apply the auth/rbac.py scope in the
  service layer the way the MCP server does, and call the audit logger from the routers.`
        }</div>

        <div style={divider} />

        {/* ── 8. Deployment ── */}
        <Eyebrow>Deployment Topology</Eyebrow>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 300, color: 'var(--dark)', marginBottom: 8 }}>
          Docker Compose — postgres, backend and frontend
        </h2>
        <div style={mono}>{
`docker-compose.yml  (abridged)

  postgres:   postgres:16-alpine · port 5432 · volume postgres_data
              healthcheck: pg_isready
  backend:    backend/Dockerfile (python:3.11-slim)
              uvicorn backend.main:app --host 0.0.0.0 --port 8000
              port 8000 · depends_on postgres (healthy) · healthcheck GET /api/health
              env: POSTGRES_*, CORS_ORIGINS, LOG_LEVEL · volume ./:/app
  frontend:   frontend/Dockerfile (node:20-alpine build → nginx:alpine)
              host port 3000 → 80 · depends_on backend (healthy)
  pgadmin:    optional, "dev" profile · port 5050

Models are fitted in memory when needed; no trained artefacts are written to disk.
The backend makes no calls to external services at runtime. Webhooks go to the URLs
you register, and narratives go to a local Ollama if you run one.`
        }</div>

      </div>
    </div>
  )
}

// ── Main InfoPage ────────────────────────────────────────────────────────

export default function InfoPage({ onLaunch }: InfoPageProps) {
  const [tab, setTab] = useState<InfoTab>('business')

  const tabBtn = (id: InfoTab): React.CSSProperties => ({
    background:       'none',
    backgroundColor:  'transparent',
    border:           'none',
    borderBottom:     `2px solid ${tab === id ? 'var(--gold-light)' : 'transparent'}`,
    marginBottom:     -1,
    padding:          '14px 24px',
    fontFamily:       'var(--fb)',
    fontSize:         11,
    fontWeight:       500,
    letterSpacing:    '1.5px',
    textTransform:    'uppercase',
    color:            tab === id ? 'var(--gold-light)' : 'rgba(255,255,255,0.4)',
    cursor:           'pointer',
    transition:       'color 0.15s',
    whiteSpace:       'nowrap',
  })

  return (
    <div>
      {/* Own sticky nav bar — not the main Nav component */}
      <nav style={{ backgroundColor: 'rgba(0,51,102,0.97)', backdropFilter: 'blur(12px)', height: 52, position: 'sticky', top: 0, zIndex: 999, borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
          <span style={{ fontFamily: 'var(--fd)', fontSize: 20, fontWeight: 300, color: '#fff', lineHeight: 1 }}>O</span>
          <em style={{ fontFamily: 'var(--fd)', fontSize: 20, fontWeight: 300, fontStyle: 'italic', color: 'var(--gold-light)', lineHeight: 1 }}>PB</em>
        </div>
        <span style={{ fontFamily: 'var(--fb)', fontSize: 9, letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
          EMPLOYEE IMPACT &amp; BUDGET OPTIMIZER · PLATFORM OVERVIEW
        </span>
        <button
          onClick={onLaunch}
          style={{ fontFamily: 'var(--fb)', fontSize: 9, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', background: 'var(--gold)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', padding: '8px 16px', cursor: 'pointer', transition: 'background 0.15s' }}
          onMouseOver={(e) => { (e.target as HTMLButtonElement).style.background = 'var(--gold-light)'; (e.target as HTMLButtonElement).style.color = 'var(--primary)' }}
          onMouseOut={(e) => { (e.target as HTMLButtonElement).style.background = 'var(--gold)'; (e.target as HTMLButtonElement).style.color = '#fff' }}
        >
          Launch Application →
        </button>
      </nav>

      {/* Hero — padding-bottom: 0 so tab bar merges with hero border */}
      <div style={hero}>
        <div style={heroInner}>
          <Eyebrow light>EIBO · Platform Overview</Eyebrow>
          <h1 style={{ fontFamily: 'var(--fd)', fontSize: 40, fontWeight: 300, color: '#fff', maxWidth: 680, lineHeight: 1.25, margin: '0 0 16px' }}>
            Turn budget pressure into{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>strategic clarity.</em>
          </h1>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 14, color: 'rgba(255,255,255,0.6)', maxWidth: 560, lineHeight: 1.75, margin: '0 0 40px' }}>
            EIBO gives organizational leaders a data-driven lens to balance cost targets
            with critical talent retention — without sacrificing the human judgment that
            defines responsible decision-making.
          </p>
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', marginBottom: 40 }}>
            <KpiStat value="17"    label="Analytical capabilities across the workforce decision lifecycle" />
            <KpiStat value="ILP"   label="Exact retention optimizer (PuLP / CBC), time-limited to 8 seconds per solve" />
            <KpiStat value="Demo"  label="Synthetic organizations only: no HRIS is connected to the web app" />
            <KpiStat value="$0"    label="Licensing cost — fully open source" />
          </div>

          {/* Tab bar — bottom of hero, marginBottom: -1 merges border */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', marginTop: 16 }}>
            <button style={tabBtn('business')}    onClick={() => setTab('business')}>
              Business View
            </button>
            <button style={tabBtn('engineering')} onClick={() => setTab('engineering')}>
              Engineering View
            </button>
          </div>
        </div>
      </div>

      {/* Tab content */}
      {tab === 'business'    ? <BusinessView />    : <EngineeringView />}
    </div>
  )
}
