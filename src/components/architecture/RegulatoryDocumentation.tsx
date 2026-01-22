import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  Lock,
  FileCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Key,
  Users,
  Database,
  Activity,
  Clock,
  FileText,
  Brain,
  Server,
  Globe
} from "lucide-react";

export const RegulatoryDocumentation = () => {
  return (
    <div className="space-y-12">
      {/* Section 1: HIPAA Compliance */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="destructive">3.1</Badge>
          <h2 className="text-2xl font-bold">HIPAA Compliance Matrix</h2>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-destructive" />
              Health Insurance Portability and Accountability Act
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-3 text-left font-semibold">HIPAA Requirement</th>
                    <th className="p-3 text-left font-semibold">Implementation</th>
                    <th className="p-3 text-center font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-medium">Access Control (§164.312(a)(1))</td>
                    <td className="p-3 text-muted-foreground">Role-based access control (RBAC) with persona-specific permissions. Supabase authentication with MFA support.</td>
                    <td className="p-3 text-center"><CheckCircle className="mx-auto h-5 w-5 text-success" /></td>
                  </tr>
                  <tr className="border-t bg-muted/20">
                    <td className="p-3 font-medium">Audit Controls (§164.312(b))</td>
                    <td className="p-3 text-muted-foreground">Complete audit trail logging for all data access, modifications, and CDS recommendations. Immutable logs in TiDB.</td>
                    <td className="p-3 text-center"><CheckCircle className="mx-auto h-5 w-5 text-success" /></td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-medium">Integrity (§164.312(c)(1))</td>
                    <td className="p-3 text-muted-foreground">Data integrity verification through checksums. Non-LLM storage ensures accuracy. Graph DB for relationship integrity.</td>
                    <td className="p-3 text-center"><CheckCircle className="mx-auto h-5 w-5 text-success" /></td>
                  </tr>
                  <tr className="border-t bg-muted/20">
                    <td className="p-3 font-medium">Transmission Security (§164.312(e)(1))</td>
                    <td className="p-3 text-muted-foreground">TLS 1.3 encryption for all data in transit. End-to-end encryption for API communications.</td>
                    <td className="p-3 text-center"><CheckCircle className="mx-auto h-5 w-5 text-success" /></td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-medium">Person Authentication (§164.312(d))</td>
                    <td className="p-3 text-muted-foreground">Multi-factor authentication. Unique user identification. Session management with timeouts.</td>
                    <td className="p-3 text-center"><CheckCircle className="mx-auto h-5 w-5 text-success" /></td>
                  </tr>
                  <tr className="border-t bg-muted/20">
                    <td className="p-3 font-medium">Minimum Necessary (§164.502(b))</td>
                    <td className="p-3 text-muted-foreground">RAG orchestration layer enforces context-appropriate data access. Patient-specific queries only retrieve relevant data.</td>
                    <td className="p-3 text-center"><CheckCircle className="mx-auto h-5 w-5 text-success" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* PHI Handling */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Protected Health Information (PHI) Handling
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border-2 border-success/30 bg-success/5 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Database className="h-5 w-5 text-success" />
                <span className="font-semibold">At Rest</span>
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• AES-256 encryption</li>
                <li>• Key management via vault</li>
                <li>• Encrypted backups</li>
              </ul>
            </div>
            <div className="rounded-lg border-2 border-primary/30 bg-primary/5 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                <span className="font-semibold">In Transit</span>
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• TLS 1.3 everywhere</li>
                <li>• Certificate pinning</li>
                <li>• Encrypted API calls</li>
              </ul>
            </div>
            <div className="rounded-lg border-2 border-secondary/30 bg-secondary/5 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5 text-secondary" />
                <span className="font-semibold">In Processing</span>
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Isolated LLM instances</li>
                <li>• No PHI in prompts</li>
                <li>• Memory sanitization</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Section 2: UAE Healthcare Regulations */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="destructive">3.2</Badge>
          <h2 className="text-2xl font-bold">UAE Healthcare Regulations</h2>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Department of Health (DOH) & MOHAP Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h5 className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="h-4 w-4 text-success" />
                    JAWDA Quality Standards
                  </h5>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Full integration with JAWDA KPI framework. Automated reporting and compliance tracking.
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h5 className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="h-4 w-4 text-success" />
                    Data Residency
                  </h5>
                  <p className="mt-1 text-sm text-muted-foreground">
                    All PHI stored within UAE data centers. Configurable for regional compliance.
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h5 className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="h-4 w-4 text-success" />
                    Licensure Verification
                  </h5>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Integration with DOH/DHA licensure systems for provider validation.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h5 className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="h-4 w-4 text-success" />
                    ICD-10 AM Compliance
                  </h5>
                  <p className="mt-1 text-sm text-muted-foreground">
                    CDS engine validates ICD coding against UAE-specific requirements and DRG mappings.
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h5 className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="h-4 w-4 text-success" />
                    Clinical Appropriateness
                  </h5>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Appropriateness checks aligned with UAE clinical practice guidelines.
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h5 className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="h-4 w-4 text-success" />
                    Consent Management
                  </h5>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Patient consent tracking per UAE Federal Law No. 2 of 2019.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Section 3: Data Governance Framework */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="destructive">3.3</Badge>
          <h2 className="text-2xl font-bold">Data Governance Framework</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Data Stewardship Model
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg bg-primary/10 p-4">
                  <h5 className="font-semibold text-primary">Data Owner</h5>
                  <p className="text-sm text-muted-foreground">Medical Director - Accountable for data quality and access policies</p>
                </div>
                <div className="rounded-lg bg-secondary/10 p-4">
                  <h5 className="font-semibold text-secondary">Data Steward</h5>
                  <p className="text-sm text-muted-foreground">Quality Manager - Day-to-day governance and compliance monitoring</p>
                </div>
                <div className="rounded-lg bg-accent/10 p-4">
                  <h5 className="font-semibold text-accent">Data Custodian</h5>
                  <p className="text-sm text-muted-foreground">IT/Technical Team - Technical implementation and security</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="h-5 w-5" />
                Data Quality Standards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="font-medium">Accuracy</span>
                  <Badge variant="outline">Validated at ingestion</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="font-medium">Completeness</span>
                  <Badge variant="outline">Schema enforcement</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="font-medium">Consistency</span>
                  <Badge variant="outline">Cross-DB validation</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="font-medium">Timeliness</span>
                  <Badge variant="outline">Real-time sync</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="font-medium">Uniqueness</span>
                  <Badge variant="outline">Deduplication rules</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Lineage */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Data Lineage Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center justify-center gap-4 rounded-lg bg-muted/50 p-6">
              <div className="rounded-lg bg-card px-4 py-2 shadow-sm">
                <p className="text-xs text-muted-foreground">Source</p>
                <p className="font-semibold">HIS/EMR</p>
              </div>
              <span className="text-muted-foreground">→</span>
              <div className="rounded-lg bg-card px-4 py-2 shadow-sm">
                <p className="text-xs text-muted-foreground">Ingestion</p>
                <p className="font-semibold">Data Pipeline</p>
              </div>
              <span className="text-muted-foreground">→</span>
              <div className="rounded-lg bg-card px-4 py-2 shadow-sm">
                <p className="text-xs text-muted-foreground">Storage</p>
                <p className="font-semibold">TiDB/Neo4j</p>
              </div>
              <span className="text-muted-foreground">→</span>
              <div className="rounded-lg bg-card px-4 py-2 shadow-sm">
                <p className="text-xs text-muted-foreground">Processing</p>
                <p className="font-semibold">RAG Engines</p>
              </div>
              <span className="text-muted-foreground">→</span>
              <div className="rounded-lg bg-card px-4 py-2 shadow-sm">
                <p className="text-xs text-muted-foreground">Output</p>
                <p className="font-semibold">CDS Decision</p>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Every data transformation is logged with timestamp, actor, and operation type
            </p>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Section 4: Audit Trail Requirements */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="destructive">3.4</Badge>
          <h2 className="text-2xl font-bold">Audit Trail Requirements</h2>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Audit Log Structure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-3 text-left font-semibold">Field</th>
                    <th className="p-3 text-left font-semibold">Description</th>
                    <th className="p-3 text-left font-semibold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-mono text-xs">timestamp</td>
                    <td className="p-3">ISO 8601 datetime with timezone</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">2026-01-22T10:30:00+04:00</td>
                  </tr>
                  <tr className="border-t bg-muted/20">
                    <td className="p-3 font-mono text-xs">user_id</td>
                    <td className="p-3">Unique user identifier</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">usr_abc123</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-mono text-xs">user_role</td>
                    <td className="p-3">Role at time of action</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">physician</td>
                  </tr>
                  <tr className="border-t bg-muted/20">
                    <td className="p-3 font-mono text-xs">action</td>
                    <td className="p-3">Action performed</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">CDS_QUERY | VIEW_PATIENT | OVERRIDE_ALERT</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-mono text-xs">resource_type</td>
                    <td className="p-3">Type of resource accessed</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">patient | kpi | simulation</td>
                  </tr>
                  <tr className="border-t bg-muted/20">
                    <td className="p-3 font-mono text-xs">resource_id</td>
                    <td className="p-3">Specific resource identifier</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">pat_xyz789</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-mono text-xs">ip_address</td>
                    <td className="p-3">Source IP address</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">192.168.1.100</td>
                  </tr>
                  <tr className="border-t bg-muted/20">
                    <td className="p-3 font-mono text-xs">session_id</td>
                    <td className="p-3">Session identifier</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">sess_def456</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-mono text-xs">result</td>
                    <td className="p-3">Action result</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">success | denied | error</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Audit Events */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-primary" />
                Clinical Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Patient record access</li>
                <li>• CDS recommendation viewed</li>
                <li>• Alert acknowledged/overridden</li>
                <li>• Drug-interaction check</li>
                <li>• ICD code validation</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileCheck className="h-4 w-4 text-secondary" />
                Administrative Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• User login/logout</li>
                <li>• Permission changes</li>
                <li>• KPI configuration updates</li>
                <li>• Alert threshold changes</li>
                <li>• Model approval actions</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Brain className="h-4 w-4 text-accent" />
                AI/Model Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• RAG query executed</li>
                <li>• LLM prompt/response</li>
                <li>• Model version used</li>
                <li>• Retraining triggered</li>
                <li>• Model rollback</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Retention Policy */}
        <Card className="bg-warning/5 border-warning/20">
          <CardContent className="flex items-start gap-4 p-6">
            <Clock className="h-8 w-8 shrink-0 text-warning" />
            <div>
              <h4 className="font-semibold">Audit Log Retention Policy</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                All audit logs are retained for a minimum of <strong>7 years</strong> as per healthcare regulatory requirements.
                Logs are stored in immutable append-only storage with cryptographic verification.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="page-break" />

      {/* Section 5: Model Governance & Explainability */}
      <section className="arch-slide space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="destructive">3.5</Badge>
          <h2 className="text-2xl font-bold">Model Governance & Explainability</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI Model Lifecycle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">1</div>
                  <div>
                    <h5 className="font-semibold">Development</h5>
                    <p className="text-sm text-muted-foreground">Training on approved datasets only</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">2</div>
                  <div>
                    <h5 className="font-semibold">Validation</h5>
                    <p className="text-sm text-muted-foreground">Clinical accuracy testing & bias detection</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">3</div>
                  <div>
                    <h5 className="font-semibold">Approval</h5>
                    <p className="text-sm text-muted-foreground">Human-in-the-loop review by Medical Director</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success text-sm font-bold text-success-foreground">4</div>
                  <div>
                    <h5 className="font-semibold">Deployment</h5>
                    <p className="text-sm text-muted-foreground">Canary rollout with monitoring</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-warning text-sm font-bold text-warning-foreground">5</div>
                  <div>
                    <h5 className="font-semibold">Monitoring</h5>
                    <p className="text-sm text-muted-foreground">Continuous performance tracking</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Explainability Framework
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h5 className="font-semibold">Decision Traceability</h5>
                  <p className="text-sm text-muted-foreground">
                    Every CDS recommendation includes links to source evidence (guidelines, patient data, graph paths)
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h5 className="font-semibold">Feature Attribution</h5>
                  <p className="text-sm text-muted-foreground">
                    Key factors influencing each recommendation are displayed with confidence scores
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h5 className="font-semibold">Graph Visualization</h5>
                  <p className="text-sm text-muted-foreground">
                    Drug-disease-gene relationships shown as interactive graph for clinical review
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <h5 className="font-semibold">Confidence Intervals</h5>
                  <p className="text-sm text-muted-foreground">
                    Risk predictions include uncertainty bounds and data quality indicators
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* No Black Box */}
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/20">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h3 className="text-xl font-bold">No Black-Box Decisions</h3>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              Every AI-assisted decision in cds.gov-cloud.ai is explainable, traceable, and auditable.
              Clinicians can always understand why a recommendation was made and override with documented reasoning.
            </p>
          </CardContent>
        </Card>

        {/* Model Versioning */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              Model Versioning & Rollback
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-3 text-left font-semibold">Version</th>
                    <th className="p-3 text-left font-semibold">Model</th>
                    <th className="p-3 text-left font-semibold">Released</th>
                    <th className="p-3 text-left font-semibold">Approved By</th>
                    <th className="p-3 text-center font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t bg-success/5">
                    <td className="p-3 font-mono">v2.3.1</td>
                    <td className="p-3">CDS-Mistral-7B</td>
                    <td className="p-3">2026-01-15</td>
                    <td className="p-3">Dr. Medical Director</td>
                    <td className="p-3 text-center"><Badge className="bg-success">Active</Badge></td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-mono">v2.3.0</td>
                    <td className="p-3">CDS-Mistral-7B</td>
                    <td className="p-3">2026-01-01</td>
                    <td className="p-3">Dr. Medical Director</td>
                    <td className="p-3 text-center"><Badge variant="outline">Archived</Badge></td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-mono">v2.2.5</td>
                    <td className="p-3">CDS-Mistral-7B</td>
                    <td className="p-3">2025-12-15</td>
                    <td className="p-3">Dr. Medical Director</td>
                    <td className="p-3 text-center"><Badge variant="outline">Archived</Badge></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              <strong>Rollback capability:</strong> Any previous approved version can be restored within minutes if issues are detected with the current model.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};
