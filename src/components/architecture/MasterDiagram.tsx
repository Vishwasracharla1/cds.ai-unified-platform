import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  Server,
  Lock,
  ArrowDown,
  ArrowRight,
  Stethoscope,
  ClipboardCheck,
  Crown,
  Laptop,
  Cloud,
  GitBranch,
  Workflow,
  FileText,
  Building2
} from "lucide-react";

export const MasterDiagram = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold">Master Unified Architecture Diagram</h2>
        <p className="mt-2 text-muted-foreground">
          Complete system view combining all architectural perspectives
        </p>
      </div>

      {/* The Master Diagram */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {/* Layer 1: Users/Personas */}
          <div className="border-b bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Personas & Access Layer
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg">
                  <Stethoscope className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xs font-medium">Physicians</span>
                <Badge variant="outline" className="text-xs">User</Badge>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xs font-medium">Nurses</span>
                <Badge variant="outline" className="text-xs">User</Badge>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg">
                  <Activity className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xs font-medium">Radiologists</span>
                <Badge variant="outline" className="text-xs">User</Badge>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary shadow-lg">
                  <ClipboardCheck className="h-6 w-6 text-secondary-foreground" />
                </div>
                <span className="text-xs font-medium">Quality Mgr</span>
                <Badge variant="outline" className="text-xs">Admin</Badge>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-warning shadow-lg">
                  <Crown className="h-6 w-6 text-warning-foreground" />
                </div>
                <span className="text-xs font-medium">Med. Director</span>
                <Badge variant="outline" className="text-xs">Super Admin</Badge>
              </div>
            </div>
          </div>

          {/* Connection Arrow */}
          <div className="flex justify-center bg-muted/30 py-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>

          {/* Layer 2: Presentation */}
          <div className="border-b bg-card p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Presentation Layer
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="rounded-lg border bg-muted/50 px-4 py-3 text-center">
                <Laptop className="mx-auto h-5 w-5 text-primary" />
                <span className="mt-1 block text-xs font-medium">Web Dashboard</span>
              </div>
              <div className="rounded-lg border bg-muted/50 px-4 py-3 text-center">
                <Laptop className="mx-auto h-5 w-5 text-primary" />
                <span className="mt-1 block text-xs font-medium">Clinical UI</span>
              </div>
              <div className="rounded-lg border bg-muted/50 px-4 py-3 text-center">
                <Laptop className="mx-auto h-5 w-5 text-primary" />
                <span className="mt-1 block text-xs font-medium">Admin Console</span>
              </div>
              <div className="rounded-lg border bg-muted/50 px-4 py-3 text-center">
                <MessageSquare className="mx-auto h-5 w-5 text-primary" />
                <span className="mt-1 block text-xs font-medium">Chatbot Interface</span>
              </div>
            </div>
          </div>

          {/* Connection Arrow */}
          <div className="flex justify-center bg-muted/30 py-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>

          {/* Layer 3: API Gateway */}
          <div className="bg-gradient-to-r from-primary to-secondary py-4 text-center text-primary-foreground">
            <h3 className="text-sm font-semibold uppercase tracking-wide opacity-80">API Gateway</h3>
            <p className="text-lg font-bold">FastAPI + Authentication + Rate Limiting</p>
          </div>

          {/* Connection Arrow */}
          <div className="flex justify-center bg-muted/30 py-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>

          {/* Layer 4: Orchestration */}
          <div className="border-b bg-accent/10 p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Unified RAG Orchestration Layer
            </h3>
            <div className="mx-auto max-w-3xl rounded-xl border-2 border-accent bg-card p-4">
              <div className="grid gap-3 text-center md:grid-cols-4">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Workflow className="mx-auto h-5 w-5 text-accent" />
                  <span className="mt-1 block text-xs font-medium">Intent Router</span>
                </div>
                <div className="rounded-lg bg-accent/10 p-2">
                  <Brain className="mx-auto h-5 w-5 text-accent" />
                  <span className="mt-1 block text-xs font-medium">Context Manager</span>
                </div>
                <div className="rounded-lg bg-accent/10 p-2">
                  <Shield className="mx-auto h-5 w-5 text-accent" />
                  <span className="mt-1 block text-xs font-medium">Governance</span>
                </div>
                <div className="rounded-lg bg-accent/10 p-2">
                  <Lock className="mx-auto h-5 w-5 text-accent" />
                  <span className="mt-1 block text-xs font-medium">Consent Check</span>
                </div>
              </div>
            </div>
          </div>

          {/* Connection Arrow */}
          <div className="flex justify-center bg-muted/30 py-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>

          {/* Layer 5: RAG Engines */}
          <div className="border-b bg-card p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Intelligence Engines (4 RAGs)
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <FileText className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="font-semibold text-primary">JSON RAG</span>
                </div>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  <li>• Guidelines & Policies</li>
                  <li>• KPI Definitions</li>
                  <li>• Structured Docs</li>
                </ul>
              </div>

              <div className="rounded-xl border-2 border-secondary/30 bg-secondary/5 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                    <GitBranch className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <span className="font-semibold text-secondary">Graph RAG</span>
                </div>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  <li>• Patient–Drug–Disease</li>
                  <li>• Gene–Protein Maps</li>
                  <li>• Contraindications</li>
                </ul>
              </div>

              <div className="rounded-xl border-2 border-accent/30 bg-accent/5 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                    <Activity className="h-4 w-4 text-accent-foreground" />
                  </div>
                  <span className="font-semibold text-accent">Simulation RAG</span>
                </div>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  <li>• What-if Analysis</li>
                  <li>• KPI Deltas</li>
                  <li>• Risk Forecasting</li>
                </ul>
              </div>

              <div className="rounded-xl border-2 border-warning/30 bg-warning/5 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning">
                    <TrendingUp className="h-4 w-4 text-warning-foreground" />
                  </div>
                  <span className="font-semibold text-warning">KPI Pipeline</span>
                </div>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  <li>• Deterministic Math</li>
                  <li>• Trend Analysis</li>
                  <li>• LLM Synthesis</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Connection Arrow */}
          <div className="flex justify-center bg-muted/30 py-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>

          {/* Layer 6: Capability Engines */}
          <div className="border-b bg-muted/20 p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Capability Engines
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="rounded-lg border bg-card px-4 py-3 shadow-sm">
                <Stethoscope className="mx-auto h-5 w-5 text-primary" />
                <span className="mt-1 block text-xs font-medium">Clinical CDS</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-3 shadow-sm">
                <TrendingUp className="mx-auto h-5 w-5 text-secondary" />
                <span className="mt-1 block text-xs font-medium">KPI Intelligence</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-3 shadow-sm">
                <AlertTriangle className="mx-auto h-5 w-5 text-warning" />
                <span className="mt-1 block text-xs font-medium">Risk Engine</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-3 shadow-sm">
                <MessageSquare className="mx-auto h-5 w-5 text-info" />
                <span className="mt-1 block text-xs font-medium">Conversational AI</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-3 shadow-sm">
                <Shield className="mx-auto h-5 w-5 text-destructive" />
                <span className="mt-1 block text-xs font-medium">Governance</span>
              </div>
            </div>
          </div>

          {/* Connection Arrow */}
          <div className="flex justify-center bg-muted/30 py-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>

          {/* Layer 7: Data Layer */}
          <div className="border-b bg-card p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Data & Storage Layer
            </h3>
            <div className="grid gap-3 md:grid-cols-5">
              <div className="rounded-lg bg-gradient-to-b from-primary/20 to-primary/10 p-4 text-center">
                <Database className="mx-auto h-6 w-6 text-primary" />
                <span className="mt-2 block text-sm font-bold">TiDB</span>
                <span className="text-xs text-muted-foreground">Analytics</span>
              </div>
              <div className="rounded-lg bg-gradient-to-b from-secondary/20 to-secondary/10 p-4 text-center">
                <Database className="mx-auto h-6 w-6 text-secondary" />
                <span className="mt-2 block text-sm font-bold">Supabase</span>
                <span className="text-xs text-muted-foreground">Structured</span>
              </div>
              <div className="rounded-lg bg-gradient-to-b from-accent/20 to-accent/10 p-4 text-center">
                <GitBranch className="mx-auto h-6 w-6 text-accent" />
                <span className="mt-2 block text-sm font-bold">Neo4j</span>
                <span className="text-xs text-muted-foreground">Graph DB</span>
              </div>
              <div className="rounded-lg bg-gradient-to-b from-warning/20 to-warning/10 p-4 text-center">
                <GitBranch className="mx-auto h-6 w-6 text-warning" />
                <span className="mt-2 block text-sm font-bold">ArangoDB</span>
                <span className="text-xs text-muted-foreground">Multi-model</span>
              </div>
              <div className="rounded-lg bg-gradient-to-b from-info/20 to-info/10 p-4 text-center">
                <Brain className="mx-auto h-6 w-6 text-info" />
                <span className="mt-2 block text-sm font-bold">Vector DB</span>
                <span className="text-xs text-muted-foreground">Embeddings</span>
              </div>
            </div>
          </div>

          {/* Connection Arrow */}
          <div className="flex justify-center bg-muted/30 py-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>

          {/* Layer 8: LLM Layer */}
          <div className="border-b bg-gradient-to-r from-info/10 via-primary/10 to-secondary/10 p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              LLM Layer (Governed)
            </h3>
            <div className="mx-auto max-w-2xl rounded-xl border-2 border-info bg-card p-4">
              <div className="flex items-center justify-center gap-4">
                <Cloud className="h-8 w-8 text-info" />
                <div className="text-center">
                  <span className="text-lg font-bold">Ollama</span>
                  <p className="text-xs text-muted-foreground">Multi-model • Multimodal • Self-hosted</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Badge variant="outline">Mistral 7B</Badge>
                <Badge variant="outline">Llama 2</Badge>
                <Badge variant="outline">Code Llama</Badge>
                <Badge variant="outline">Custom Models</Badge>
              </div>
            </div>
          </div>

          {/* Layer 9: External Systems */}
          <div className="bg-muted/30 p-6">
            <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              External Systems (Source of Record)
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="rounded-lg border bg-card px-4 py-2 shadow-sm">
                <Building2 className="mx-auto h-5 w-5 text-muted-foreground" />
                <span className="mt-1 block text-xs">HIS</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-2 shadow-sm">
                <Building2 className="mx-auto h-5 w-5 text-muted-foreground" />
                <span className="mt-1 block text-xs">EMR/EHR</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-2 shadow-sm">
                <Server className="mx-auto h-5 w-5 text-muted-foreground" />
                <span className="mt-1 block text-xs">LIS</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-2 shadow-sm">
                <Server className="mx-auto h-5 w-5 text-muted-foreground" />
                <span className="mt-1 block text-xs">RIS</span>
              </div>
              <div className="rounded-lg border bg-card px-4 py-2 shadow-sm">
                <Building2 className="mx-auto h-5 w-5 text-muted-foreground" />
                <span className="mt-1 block text-xs">FHIS</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Diagram Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-primary" />
              <span className="text-sm">Clinical/User Components</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-secondary" />
              <span className="text-sm">Admin/Quality Components</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-accent" />
              <span className="text-sm">Orchestration/Intelligence</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-warning" />
              <span className="text-sm">Analytics/KPI Components</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-info" />
              <span className="text-sm">AI/LLM Components</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-destructive" />
              <span className="text-sm">Governance/Security</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-muted" />
              <span className="text-sm">External Systems</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowDown className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Data Flow Direction</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Differentiators Summary */}
      <Card className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <CardHeader>
          <CardTitle className="text-center">Key Platform Differentiators (USP)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border bg-card p-4">
              <h4 className="font-semibold">Unified Orchestration</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                4 specialized RAGs under one intelligent orchestration layer
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <h4 className="font-semibold">Non-LLM Data Storage</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Deterministic accuracy with LLM for synthesis only
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <h4 className="font-semibold">Polyglot Persistence</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Right database for each workload (TiDB, Neo4j, Supabase, ArangoDB)
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <h4 className="font-semibold">Explainable AI</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Every decision traceable with clinical evidence
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <h4 className="font-semibold">Multi-Tenant Scale</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                National healthcare infrastructure ready
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <h4 className="font-semibold">Zero Vendor Lock-in</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Open architecture with self-hosted LLM (Ollama)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
