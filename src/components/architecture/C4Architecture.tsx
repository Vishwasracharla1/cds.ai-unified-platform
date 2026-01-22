import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Users,
  Database,
  Server,
  Cloud,
  Laptop,
  Building2,
  ArrowDown,
  ArrowRight,
  Box,
  Layers,
  FileText,
  Brain,
  Activity,
  TrendingUp,
  MessageSquare,
  Shield,
  Lock,
  Workflow,
  GitBranch
} from "lucide-react";

export const C4Architecture = () => {
  return (
    <div className="space-y-12">
      {/* Level 1: System Context */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge className="bg-primary">Level 1</Badge>
          <h2 className="text-2xl font-bold">System Context Diagram</h2>
        </div>
        <p className="text-muted-foreground">
          Shows cds.gov-cloud.ai in the context of its users and external systems
        </p>

        <Card>
          <CardContent className="p-8">
            <div className="flex flex-col items-center gap-8">
              {/* External Users */}
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <span className="text-sm font-medium">Clinicians</span>
                  <span className="text-xs text-muted-foreground">Physicians, Nurses, Radiologists</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
                    <Users className="h-8 w-8 text-secondary" />
                  </div>
                  <span className="text-sm font-medium">Quality Managers</span>
                  <span className="text-xs text-muted-foreground">Admin Users</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-warning/20">
                    <Users className="h-8 w-8 text-warning" />
                  </div>
                  <span className="text-sm font-medium">Medical Directors</span>
                  <span className="text-xs text-muted-foreground">Super Admins</span>
                </div>
              </div>

              <ArrowDown className="h-8 w-8 text-muted-foreground" />

              {/* Main System */}
              <div className="w-full max-w-2xl rounded-2xl border-4 border-primary bg-gradient-to-br from-primary/10 to-secondary/10 p-8 text-center">
                <h3 className="text-2xl font-bold text-primary">cds.gov-cloud.ai</h3>
                <p className="mt-2 text-muted-foreground">
                  Unified Clinical Intelligence & Decision Support Platform
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <Badge>CDS</Badge>
                  <Badge>KPI Analytics</Badge>
                  <Badge>Risk Prediction</Badge>
                  <Badge>Governance</Badge>
                </div>
              </div>

              <ArrowDown className="h-8 w-8 text-muted-foreground" />

              {/* External Systems */}
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted">
                    <Building2 className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-medium">HIS/EMR</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted">
                    <Database className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-medium">LIS</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted">
                    <Database className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-medium">RIS</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted">
                    <Building2 className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-medium">FHIS</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted">
                    <Cloud className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-medium">Ollama LLM</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Level 2: Container Diagram */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge className="bg-secondary">Level 2</Badge>
          <h2 className="text-2xl font-bold">Container Diagram</h2>
        </div>
        <p className="text-muted-foreground">
          Shows the high-level technical building blocks of the system
        </p>

        <Card>
          <CardContent className="p-8">
            <div className="space-y-8">
              {/* Presentation Layer */}
              <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-4">
                <h4 className="mb-4 flex items-center gap-2 font-semibold text-primary">
                  <Laptop className="h-5 w-5" />
                  Presentation Layer
                </h4>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <h5 className="font-medium">Web Dashboard</h5>
                    <p className="text-xs text-muted-foreground">React SPA</p>
                  </div>
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <h5 className="font-medium">Clinical UI</h5>
                    <p className="text-xs text-muted-foreground">Point-of-care interface</p>
                  </div>
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <h5 className="font-medium">Admin Console</h5>
                    <p className="text-xs text-muted-foreground">Configuration & governance</p>
                  </div>
                </div>
              </div>

              {/* API Gateway */}
              <div className="flex justify-center">
                <div className="rounded-lg bg-gradient-to-r from-primary to-secondary px-8 py-3 text-center text-primary-foreground">
                  <h4 className="font-semibold">API Gateway</h4>
                  <p className="text-xs opacity-80">FastAPI + Authentication</p>
                </div>
              </div>

              {/* Service Layer */}
              <div className="rounded-xl border-2 border-secondary/30 bg-secondary/5 p-4">
                <h4 className="mb-4 flex items-center gap-2 font-semibold text-secondary">
                  <Server className="h-5 w-5" />
                  Application Services
                </h4>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <h5 className="font-medium">JSON RAG Service</h5>
                    <p className="text-xs text-muted-foreground">Guidelines, KPIs, Policies</p>
                  </div>
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded bg-secondary/10">
                      <GitBranch className="h-5 w-5 text-secondary" />
                    </div>
                    <h5 className="font-medium">Graph RAG Service</h5>
                    <p className="text-xs text-muted-foreground">Patient-Drug-Gene</p>
                  </div>
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded bg-accent/10">
                      <Activity className="h-5 w-5 text-accent" />
                    </div>
                    <h5 className="font-medium">Simulation Service</h5>
                    <p className="text-xs text-muted-foreground">What-if analysis</p>
                  </div>
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded bg-warning/10">
                      <TrendingUp className="h-5 w-5 text-warning" />
                    </div>
                    <h5 className="font-medium">KPI Pipeline</h5>
                    <p className="text-xs text-muted-foreground">Analytics & trends</p>
                  </div>
                </div>
              </div>

              {/* Orchestration Layer */}
              <div className="flex justify-center">
                <div className="w-full max-w-xl rounded-lg border-2 border-accent bg-accent/10 p-4 text-center">
                  <h4 className="flex items-center justify-center gap-2 font-semibold text-accent">
                    <Workflow className="h-5 w-5" />
                    RAG Orchestration Layer
                  </h4>
                  <p className="text-xs text-muted-foreground">Intent routing, context management, governance enforcement</p>
                </div>
              </div>

              {/* Data Layer */}
              <div className="rounded-xl border-2 border-warning/30 bg-warning/5 p-4">
                <h4 className="mb-4 flex items-center gap-2 font-semibold text-warning">
                  <Database className="h-5 w-5" />
                  Data Layer
                </h4>
                <div className="grid gap-4 md:grid-cols-5">
                  <div className="rounded-lg bg-card p-3 text-center shadow-sm">
                    <h5 className="text-sm font-medium">TiDB</h5>
                    <p className="text-xs text-muted-foreground">Analytics</p>
                  </div>
                  <div className="rounded-lg bg-card p-3 text-center shadow-sm">
                    <h5 className="text-sm font-medium">Supabase</h5>
                    <p className="text-xs text-muted-foreground">Structured</p>
                  </div>
                  <div className="rounded-lg bg-card p-3 text-center shadow-sm">
                    <h5 className="text-sm font-medium">Neo4j</h5>
                    <p className="text-xs text-muted-foreground">Graph</p>
                  </div>
                  <div className="rounded-lg bg-card p-3 text-center shadow-sm">
                    <h5 className="text-sm font-medium">ArangoDB</h5>
                    <p className="text-xs text-muted-foreground">Multi-model</p>
                  </div>
                  <div className="rounded-lg bg-card p-3 text-center shadow-sm">
                    <h5 className="text-sm font-medium">Vector DB</h5>
                    <p className="text-xs text-muted-foreground">Embeddings</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Level 3: Component Diagrams */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge className="bg-accent">Level 3</Badge>
          <h2 className="text-2xl font-bold">Component Diagrams - RAG Engines</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* JSON RAG */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                JSON RAG Component
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-3">
                  <h5 className="text-sm font-semibold">FastAPI API Layer</h5>
                  <p className="text-xs text-muted-foreground">POST /rag_query endpoint</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-primary/10 p-3">
                  <h5 className="text-sm font-semibold">Query Processor</h5>
                  <p className="text-xs text-muted-foreground">pipeline.rag_pipeline</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-secondary/10 p-3">
                    <h5 className="text-sm font-semibold">Vector Retriever</h5>
                    <p className="text-xs text-muted-foreground">Semantic search</p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-3">
                    <h5 className="text-sm font-semibold">Embedder</h5>
                    <p className="text-xs text-muted-foreground">compute_embeddings</p>
                  </div>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-info/10 p-3">
                  <h5 className="text-sm font-semibold">LLM Adapter</h5>
                  <p className="text-xs text-muted-foreground">Ollama API integration</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Graph RAG */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-5 w-5 text-secondary" />
                Graph RAG Component
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-3">
                  <h5 className="text-sm font-semibold">FastAPI API Layer</h5>
                  <p className="text-xs text-muted-foreground">POST /graph_rag_query, /upload_documents</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-primary/10 p-3">
                  <h5 className="text-sm font-semibold">RAG Query Processor</h5>
                  <p className="text-xs text-muted-foreground">graph_rag_pipeline</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-secondary/10 p-3">
                    <h5 className="text-sm font-semibold">Graph Retriever</h5>
                    <p className="text-xs text-muted-foreground">Neo4j traversal</p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-3">
                    <h5 className="text-sm font-semibold">Knowledge Builder</h5>
                    <p className="text-xs text-muted-foreground">Entity extraction</p>
                  </div>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-warning/10 p-3">
                  <h5 className="text-sm font-semibold">Graph + Vector Indexer</h5>
                  <p className="text-xs text-muted-foreground">Patient↔Drug↔Condition</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Simulation RAG */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" />
                Simulation RAG Component
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-3">
                  <h5 className="text-sm font-semibold">FastAPI API Layer</h5>
                  <p className="text-xs text-muted-foreground">POST /simulate</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-primary/10 p-3">
                  <h5 className="text-sm font-semibold">Simulation Orchestrator</h5>
                  <p className="text-xs text-muted-foreground">pipeline.run_simulation</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-secondary/10 p-3">
                    <h5 className="text-sm font-semibold">KPI Retrieval</h5>
                    <p className="text-xs text-muted-foreground">rag.client_rag</p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-3">
                    <h5 className="text-sm font-semibold">Risk Engine</h5>
                    <p className="text-xs text-muted-foreground">compute_risk</p>
                  </div>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-info/10 p-3">
                  <h5 className="text-sm font-semibold">LLM Explanation</h5>
                  <p className="text-xs text-muted-foreground">generate_simulation_explanation</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* KPI Pipeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-warning" />
                KPI Analysis Pipeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-3">
                  <h5 className="text-sm font-semibold">Step 1: Data Ingestion</h5>
                  <p className="text-xs text-muted-foreground">JAWDA, CDS, Client KPIs</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-primary/10 p-3">
                  <h5 className="text-sm font-semibold">Step 2: KPI Resolution</h5>
                  <p className="text-xs text-muted-foreground">resolve_kpi_by_id</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-secondary/10 p-3">
                  <h5 className="text-sm font-semibold">Step 3: Computation</h5>
                  <p className="text-xs text-muted-foreground">Deterministic math, trends, variance</p>
                </div>
                <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
                <div className="rounded-lg bg-accent/10 p-3">
                  <h5 className="text-sm font-semibold">Step 4: LLM Synthesis</h5>
                  <p className="text-xs text-muted-foreground">Root cause & recommendations</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="page-break" />

      {/* Level 4: Data Flow */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge className="bg-warning">Level 4</Badge>
          <h2 className="text-2xl font-bold">Data Flow Architecture</h2>
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="space-y-6">
              {/* Inbound Data Flow */}
              <div className="rounded-xl border-2 border-primary/30 p-4">
                <h4 className="mb-4 font-semibold text-primary">Inbound Data Flow (Systems of Record)</h4>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <div className="rounded bg-muted px-4 py-2 text-sm">HIS/EMR/EHR</div>
                  <ArrowRight className="h-4 w-4" />
                  <div className="rounded bg-muted px-4 py-2 text-sm">LIS/RIS</div>
                  <ArrowRight className="h-4 w-4" />
                  <div className="rounded bg-muted px-4 py-2 text-sm">FHIS</div>
                  <ArrowRight className="h-4 w-4" />
                  <div className="rounded bg-primary px-4 py-2 text-sm text-primary-foreground">Data Ingestion Layer</div>
                </div>
              </div>

              {/* Processing Layer */}
              <div className="rounded-xl border-2 border-secondary/30 p-4">
                <h4 className="mb-4 font-semibold text-secondary">Processing & Intelligence Layer</h4>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="rounded-lg bg-secondary/10 p-3 text-center">
                    <h5 className="text-sm font-medium">Document Parsing</h5>
                    <p className="text-xs text-muted-foreground">Chunking & extraction</p>
                  </div>
                  <div className="rounded-lg bg-secondary/10 p-3 text-center">
                    <h5 className="text-sm font-medium">Entity Recognition</h5>
                    <p className="text-xs text-muted-foreground">Patients, drugs, conditions</p>
                  </div>
                  <div className="rounded-lg bg-secondary/10 p-3 text-center">
                    <h5 className="text-sm font-medium">Embedding Generation</h5>
                    <p className="text-xs text-muted-foreground">Vector representations</p>
                  </div>
                  <div className="rounded-lg bg-secondary/10 p-3 text-center">
                    <h5 className="text-sm font-medium">Graph Building</h5>
                    <p className="text-xs text-muted-foreground">Relationship mapping</p>
                  </div>
                </div>
              </div>

              {/* Storage Distribution */}
              <div className="rounded-xl border-2 border-accent/30 p-4">
                <h4 className="mb-4 font-semibold text-accent">Storage Distribution</h4>
                <div className="grid gap-4 md:grid-cols-5">
                  <div className="space-y-2 rounded-lg bg-card p-3 shadow-sm">
                    <h5 className="text-sm font-medium">TiDB</h5>
                    <ul className="text-xs text-muted-foreground">
                      <li>• Clinical analytics</li>
                      <li>• KPI time-series</li>
                      <li>• High-volume queries</li>
                    </ul>
                  </div>
                  <div className="space-y-2 rounded-lg bg-card p-3 shadow-sm">
                    <h5 className="text-sm font-medium">Supabase</h5>
                    <ul className="text-xs text-muted-foreground">
                      <li>• User management</li>
                      <li>• KPI configs</li>
                      <li>• Metadata</li>
                    </ul>
                  </div>
                  <div className="space-y-2 rounded-lg bg-card p-3 shadow-sm">
                    <h5 className="text-sm font-medium">Neo4j</h5>
                    <ul className="text-xs text-muted-foreground">
                      <li>• Patient graphs</li>
                      <li>• Drug-disease-gene</li>
                      <li>• Deep traversal</li>
                    </ul>
                  </div>
                  <div className="space-y-2 rounded-lg bg-card p-3 shadow-sm">
                    <h5 className="text-sm font-medium">ArangoDB</h5>
                    <ul className="text-xs text-muted-foreground">
                      <li>• Multi-model</li>
                      <li>• Graph + docs</li>
                      <li>• Flexible queries</li>
                    </ul>
                  </div>
                  <div className="space-y-2 rounded-lg bg-card p-3 shadow-sm">
                    <h5 className="text-sm font-medium">Vector DB</h5>
                    <ul className="text-xs text-muted-foreground">
                      <li>• Embeddings</li>
                      <li>• Semantic search</li>
                      <li>• RAG retrieval</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Outbound Flow */}
              <div className="rounded-xl border-2 border-warning/30 p-4">
                <h4 className="mb-4 font-semibold text-warning">Outbound Data Flow</h4>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <div className="rounded bg-warning px-4 py-2 text-sm text-warning-foreground">CDS Recommendations</div>
                  <div className="rounded bg-warning/80 px-4 py-2 text-sm text-warning-foreground">Alerts</div>
                  <div className="rounded bg-warning/60 px-4 py-2 text-sm text-warning-foreground">Risk Scores</div>
                  <div className="rounded bg-warning/40 px-4 py-2 text-sm">Audit Logs</div>
                  <ArrowRight className="h-4 w-4" />
                  <div className="rounded bg-muted px-4 py-2 text-sm">Source Systems</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Integration Patterns */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge className="bg-info">Integration</Badge>
          <h2 className="text-2xl font-bold">Integration Patterns</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>API Integration Patterns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4">
                <h5 className="font-semibold">RESTful APIs</h5>
                <p className="text-sm text-muted-foreground">FastAPI endpoints for all RAG services</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="outline">POST /rag_query</Badge>
                  <Badge variant="outline">POST /simulate</Badge>
                  <Badge variant="outline">POST /graph_rag_query</Badge>
                </div>
              </div>
              <div className="rounded-lg border p-4">
                <h5 className="font-semibold">Event-Driven</h5>
                <p className="text-sm text-muted-foreground">Document ingestion queue processing</p>
              </div>
              <div className="rounded-lg border p-4">
                <h5 className="font-semibold">HL7/FHIR</h5>
                <p className="text-sm text-muted-foreground">Healthcare interoperability standards</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>LLM Integration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4">
                <h5 className="font-semibold">Ollama HTTP API</h5>
                <p className="text-sm text-muted-foreground">POST /api/generate for all LLM calls</p>
              </div>
              <div className="rounded-lg border p-4">
                <h5 className="font-semibold">Multi-Model Support</h5>
                <p className="text-sm text-muted-foreground">Text, image, and graph-aware prompts</p>
              </div>
              <div className="rounded-lg border p-4">
                <h5 className="font-semibold">Output Normalization</h5>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="outline">JSON</Badge>
                  <Badge variant="outline">Graph nodes/edges</Badge>
                  <Badge variant="outline">Natural language</Badge>
                  <Badge variant="outline">Queries</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};
