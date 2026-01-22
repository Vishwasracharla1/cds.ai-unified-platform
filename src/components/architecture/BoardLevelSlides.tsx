import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Users,
  Database,
  Brain,
  Shield,
  Activity,
  TrendingUp,
  AlertTriangle,
  MessageSquare,
  FileCheck,
  Layers,
  Server,
  Lock,
  CheckCircle,
  ArrowRight,
  Building2,
  Stethoscope,
  ClipboardCheck,
  UserCog,
  Crown
} from "lucide-react";

export const BoardLevelSlides = () => {
  return (
    <div className="space-y-12">
      {/* Slide 1: Executive Summary */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">Slide 1</Badge>
          <h2 className="text-2xl font-bold">Executive Summary & Vision</h2>
        </div>
        
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-primary to-secondary p-8 text-primary-foreground">
            <h3 className="text-3xl font-bold">What is cds.gov-cloud.ai?</h3>
            <p className="mt-4 max-w-3xl text-lg opacity-90">
              A Unified Clinical Intelligence & Decision Support Platform that delivers 
              point-of-care clinical decision support, quality analytics, risk prediction, 
              and governance automation in one integrated system.
            </p>
          </div>
          <CardContent className="p-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Point-of-Care CDS</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Real-time clinical decision support at the moment of care
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  <span className="font-semibold">Multi-Level KPI Intelligence</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  JAWDA, client-defined, and regulatory KPI analytics
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  <span className="font-semibold">Risk Prediction</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Clinical and governance risk early warning systems
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-accent" />
                  <span className="font-semibold">Governance Automation</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Automated audit trails and compliance monitoring
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Explainable AI</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Traceable clinical evidence for every recommendation
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-info" />
                  <span className="font-semibold">Conversational Intelligence</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Patient-contextual and knowledge-based chatbots
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technology Approach */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Technology Approach
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Deterministic Clinical Logic (Non-LLM)</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div className="flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2">
                <Database className="h-4 w-4 text-secondary" />
                <span className="text-sm font-medium">Multiple Specialized RAG Engines</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div className="flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2">
                <Brain className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">Knowledge Graphs</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div className="flex items-center gap-2 rounded-full bg-info/10 px-4 py-2">
                <Lock className="h-4 w-4 text-info" />
                <span className="text-sm font-medium">Governed LLM Orchestration</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Slide 2: Unified Capability Model */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">Slide 2</Badge>
          <h2 className="text-2xl font-bold">Unified Capability Model</h2>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Platform Header */}
              <div className="rounded-xl bg-gradient-to-r from-primary to-secondary p-4 text-center text-primary-foreground">
                <h3 className="text-xl font-bold">cds.gov-cloud.ai Platform</h3>
                <p className="text-sm opacity-80">Unified Clinical Intelligence System</p>
              </div>

              {/* Engine Grid */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Clinical CDS Engine */}
                <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
                      <Stethoscope className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold">Clinical CDS Engine</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Appropriateness Checks</li>
                    <li>• ICD Mapping & Validation</li>
                    <li>• Drug–Disease–Gene Reasoning</li>
                    <li>• Patient-specific Recommendations</li>
                  </ul>
                </div>

                {/* KPI Intelligence Engine */}
                <div className="rounded-lg border-2 border-secondary/20 bg-secondary/5 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-secondary">
                      <TrendingUp className="h-4 w-4 text-secondary-foreground" />
                    </div>
                    <h4 className="font-semibold">KPI Intelligence Engine</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• JAWDA KPIs</li>
                    <li>• Client-defined KPIs</li>
                    <li>• Regulatory KPIs</li>
                    <li>• Trend & Variance Analysis</li>
                  </ul>
                </div>

                {/* Risk Intelligence Engine */}
                <div className="rounded-lg border-2 border-warning/20 bg-warning/5 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-warning">
                      <AlertTriangle className="h-4 w-4 text-warning-foreground" />
                    </div>
                    <h4 className="font-semibold">Risk Intelligence Engine</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• KPI-linked Risk Register</li>
                    <li>• Clinical Risk Scoring</li>
                    <li>• Governance & Compliance Risk</li>
                    <li>• Predictive Early Warnings</li>
                  </ul>
                </div>

                {/* Simulation Engine */}
                <div className="rounded-lg border-2 border-accent/20 bg-accent/5 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-accent">
                      <Activity className="h-4 w-4 text-accent-foreground" />
                    </div>
                    <h4 className="font-semibold">Simulation & What-if Engine</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• KPI Impact Simulation</li>
                    <li>• Risk Impact Forecasting</li>
                    <li>• Management Decision Support</li>
                  </ul>
                </div>

                {/* Conversational Intelligence */}
                <div className="rounded-lg border-2 border-info/20 bg-info/5 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-info">
                      <MessageSquare className="h-4 w-4 text-info-foreground" />
                    </div>
                    <h4 className="font-semibold">Conversational Intelligence</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Patient-contextual Chatbot</li>
                    <li>• Knowledge-based CDS Chatbot</li>
                    <li>• Governance & KPI Chatbot</li>
                  </ul>
                </div>

                {/* Governance Layer */}
                <div className="rounded-lg border-2 border-destructive/20 bg-destructive/5 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-destructive">
                      <Shield className="h-4 w-4 text-destructive-foreground" />
                    </div>
                    <h4 className="font-semibold">Governance & Audit Layer</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Alerts & Actions</li>
                    <li>• Audit Trails</li>
                    <li>• Consent & Data Lineage</li>
                    <li>• Model Governance</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Slide 3: Data Architecture */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">Slide 3</Badge>
          <h2 className="text-2xl font-bold">Data Architecture & Source of Truth</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Source of Truth */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Source of Truth Strategy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border-2 border-primary/30 bg-primary/5 p-4">
                <h4 className="font-semibold text-primary">Systems of Record</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  HIS / EMR / EHR / LIS / RIS / FHIS
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">Hospital Info System</Badge>
                  <Badge variant="secondary">Electronic Medical Records</Badge>
                  <Badge variant="secondary">Lab Info System</Badge>
                  <Badge variant="secondary">Radiology Info System</Badge>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <ArrowRight className="h-6 w-6 rotate-90 text-muted-foreground" />
              </div>
              <div className="rounded-lg border-2 border-secondary/30 bg-secondary/5 p-4">
                <h4 className="font-semibold text-secondary">System of Intelligence</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  cds.gov-cloud.ai Platform
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  No dependency on LLMs for storage or correctness
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Storage Technologies */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Storage Responsibilities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <div>
                    <p className="font-medium">TiDB</p>
                    <p className="text-xs text-muted-foreground">High-volume clinical & KPI analytics</p>
                  </div>
                  <Badge>Distributed Analytics</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <div>
                    <p className="font-medium">Supabase</p>
                    <p className="text-xs text-muted-foreground">KPIs, configs, users, metadata</p>
                  </div>
                  <Badge>Structured Data</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <div>
                    <p className="font-medium">Neo4j</p>
                    <p className="text-xs text-muted-foreground">Patient–Drug–Condition reasoning</p>
                  </div>
                  <Badge>Graph Traversal</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <div>
                    <p className="font-medium">ArangoDB</p>
                    <p className="text-xs text-muted-foreground">Multi-model graph + documents</p>
                  </div>
                  <Badge>Graph + Document</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <div>
                    <p className="font-medium">Vector DB</p>
                    <p className="text-xs text-muted-foreground">Embeddings & semantic chunks</p>
                  </div>
                  <Badge>Semantic Retrieval</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="page-break" />

      {/* Slide 4: RAG Architecture */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">Slide 4</Badge>
          <h2 className="text-2xl font-bold">Four RAGs as ONE Platform (Key USP)</h2>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Orchestration Layer */}
              <div className="rounded-xl bg-gradient-to-r from-primary via-secondary to-accent p-4 text-center text-white">
                <h3 className="text-lg font-bold">Unified RAG Orchestration Layer</h3>
                <p className="text-sm opacity-90">Intent Understanding • Context Awareness • Governance Enforcement</p>
              </div>

              {/* RAG Selection Logic */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border-2 border-primary/20 bg-card p-4">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileCheck className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-semibold">Clinical & JSON RAG</h4>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>• Guidelines</li>
                    <li>• KPIs</li>
                    <li>• Policies</li>
                    <li>• Structured explanations</li>
                  </ul>
                </div>

                <div className="rounded-lg border-2 border-secondary/20 bg-card p-4">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                    <Brain className="h-5 w-5 text-secondary" />
                  </div>
                  <h4 className="font-semibold">Graph RAG</h4>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>• Patient–Drug–Disease</li>
                    <li>• Disease–Gene–Protein</li>
                    <li>• Explainable reasoning</li>
                    <li>• Contraindications</li>
                  </ul>
                </div>

                <div className="rounded-lg border-2 border-accent/20 bg-card p-4">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Activity className="h-5 w-5 text-accent" />
                  </div>
                  <h4 className="font-semibold">Simulation RAG</h4>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>• KPI deltas</li>
                    <li>• Risk impact modeling</li>
                    <li>• Decision support</li>
                  </ul>
                </div>

                <div className="rounded-lg border-2 border-warning/20 bg-card p-4">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                    <TrendingUp className="h-5 w-5 text-warning" />
                  </div>
                  <h4 className="font-semibold">KPI Analysis Pipeline</h4>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>• Deterministic math</li>
                    <li>• Trend & variance</li>
                    <li>• LLM for synthesis only</li>
                  </ul>
                </div>
              </div>

              {/* RAG Selection Table */}
              <div className="overflow-hidden rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="p-3 text-left font-semibold">User Intent</th>
                      <th className="p-3 text-left font-semibold">Activated RAG(s)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-3">"Why is this patient at risk?"</td>
                      <td className="p-3"><Badge variant="outline">Graph RAG</Badge> + <Badge variant="outline">CDS RAG</Badge></td>
                    </tr>
                    <tr className="border-t bg-muted/20">
                      <td className="p-3">"Explain JAWDA KPI drop"</td>
                      <td className="p-3"><Badge variant="outline">JSON/KPI RAG</Badge></td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-3">"What if KPI improves by 10%?"</td>
                      <td className="p-3"><Badge variant="outline">Simulation RAG</Badge></td>
                    </tr>
                    <tr className="border-t bg-muted/20">
                      <td className="p-3">"Show drug–gene interaction"</td>
                      <td className="p-3"><Badge variant="outline">Graph RAG (Neo4j)</Badge></td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-3">"Summarize compliance issues"</td>
                      <td className="p-3"><Badge variant="outline">KPI RAG</Badge> + <Badge variant="outline">Risk RAG</Badge></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Slide 5: Persona Mapping */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">Slide 5</Badge>
          <h2 className="text-2xl font-bold">Persona-to-Capability Mapping</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Physician/Nurse/Radiologist */}
          <Card className="border-2 border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <Stethoscope className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-base">Clinical Users</CardTitle>
                  <p className="text-xs text-muted-foreground">Physician / Nurse / Radiologist</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">What They See</p>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Patient-specific CDS recommendations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Alerts (appropriateness, risk, compliance)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Conversational CDS chatbot
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Drug–disease–gene explanations
                  </li>
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Behind the Scenes</p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="text-xs">Graph RAG</Badge>
                  <Badge variant="secondary" className="text-xs">CDS Rules</Badge>
                  <Badge variant="secondary" className="text-xs">ICD Validation</Badge>
                  <Badge variant="secondary" className="text-xs">Risk Scoring</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quality Manager */}
          <Card className="border-2 border-secondary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                  <ClipboardCheck className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-base">Quality Manager</CardTitle>
                  <p className="text-xs text-muted-foreground">Admin Role</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">What They See</p>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    KPI dashboards (JAWDA + client)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Case-level drill-down
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Simulation & what-if analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Audit trails & compliance gaps
                  </li>
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Behind the Scenes</p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="text-xs">KPI RAG</Badge>
                  <Badge variant="secondary" className="text-xs">Simulation RAG</Badge>
                  <Badge variant="secondary" className="text-xs">Risk Register</Badge>
                  <Badge variant="secondary" className="text-xs">Governance</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Director */}
          <Card className="border-2 border-warning/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning">
                  <Crown className="h-6 w-6 text-warning-foreground" />
                </div>
                <div>
                  <CardTitle className="text-base">Medical Director</CardTitle>
                  <p className="text-xs text-muted-foreground">Super Admin Role</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">What They Control</p>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Organization-wide dashboards
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Risk thresholds & alert policies
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Model approval & governance
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-success" />
                    Regulatory reporting
                  </li>
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Behind the Scenes</p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="text-xs">Full Orchestration</Badge>
                  <Badge variant="secondary" className="text-xs">Model Lifecycle</Badge>
                  <Badge variant="secondary" className="text-xs">Consent/Audit</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="page-break" />

      {/* Slide 6: LLM & Model Governance */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">Slide 6</Badge>
          <h2 className="text-2xl font-bold">LLM & Model Governance</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Ollama Multi-Model Deployment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-muted/50 p-4">
                <h4 className="font-semibold">Multimodal Capabilities</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge>Text</Badge>
                  <Badge>Image</Badge>
                  <Badge>Graph-aware Prompts</Badge>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">Output Types by Intent</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded bg-primary/10 p-2">JSON</div>
                  <div className="rounded bg-secondary/10 p-2">Graph Edges/Nodes</div>
                  <div className="rounded bg-accent/10 p-2">Natural Language</div>
                  <div className="rounded bg-warning/10 p-2">Queries</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Governance Framework
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Human-in-the-loop approval</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Relearning only from approved data</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Full audit trail of model outputs</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Rollback & versioning supported</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="page-break" />

      {/* Slide 7: Non-Functional & Regulatory */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">Slide 7</Badge>
          <h2 className="text-2xl font-bold">Non-Functional & Regulatory Strength</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-success/5 border-success/20">
            <CardContent className="flex items-center gap-4 p-6">
              <Shield className="h-10 w-10 text-success" />
              <div>
                <h4 className="font-bold">HIPAA-Ready</h4>
                <p className="text-sm text-muted-foreground">Full compliance framework</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="flex items-center gap-4 p-6">
              <Building2 className="h-10 w-10 text-primary" />
              <div>
                <h4 className="font-bold">UAE Regulations</h4>
                <p className="text-sm text-muted-foreground">Healthcare compliance</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/5 border-secondary/20">
            <CardContent className="flex items-center gap-4 p-6">
              <FileCheck className="h-10 w-10 text-secondary" />
              <div>
                <h4 className="font-bold">Full Auditability</h4>
                <p className="text-sm text-muted-foreground">Complete audit trails</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent/5 border-accent/20">
            <CardContent className="flex items-center gap-4 p-6">
              <Brain className="h-10 w-10 text-accent" />
              <div>
                <h4 className="font-bold">Explainable AI</h4>
                <p className="text-sm text-muted-foreground">No black-box decisions</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-warning/5 border-warning/20">
            <CardContent className="flex items-center gap-4 p-6">
              <Users className="h-10 w-10 text-warning" />
              <div>
                <h4 className="font-bold">Multi-Tenant</h4>
                <p className="text-sm text-muted-foreground">National scale ready</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-info/5 border-info/20">
            <CardContent className="flex items-center gap-4 p-6">
              <Lock className="h-10 w-10 text-info" />
              <div>
                <h4 className="font-bold">Zero Vendor Lock-in</h4>
                <p className="text-sm text-muted-foreground">Open architecture</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};
