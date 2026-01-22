import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SectionType } from "@/pages/Index";
import { 
  LayoutDashboard, 
  Layers, 
  Shield, 
  GitBranch,
  ChevronRight,
  Building2,
  Users,
  Database,
  Brain,
  Lock,
  FileCheck
} from "lucide-react";

interface TableOfContentsProps {
  onNavigate: (section: SectionType) => void;
}

const sections = [
  {
    id: "board" as SectionType,
    title: "1. Board-Level Architecture",
    description: "Executive presentation slides for stakeholders and decision-makers",
    icon: LayoutDashboard,
    subsections: [
      "1.1 Executive Summary & Vision",
      "1.2 Unified Capability Model",
      "1.3 Strategic Value Proposition",
      "1.4 Persona-to-Capability Mapping",
      "1.5 Investment & ROI Overview"
    ]
  },
  {
    id: "c4" as SectionType,
    title: "2. C4 Technical Reference Architecture",
    description: "Deep technical architecture following C4 model (Context, Container, Component, Code)",
    icon: Layers,
    subsections: [
      "2.1 System Context Diagram",
      "2.2 Container Diagram",
      "2.3 Component Diagrams (4 RAG Engines)",
      "2.4 Data Flow Architecture",
      "2.5 Integration Patterns"
    ]
  },
  {
    id: "regulatory" as SectionType,
    title: "3. Regulatory Documentation",
    description: "Compliance, governance, and regulatory framework documentation",
    icon: Shield,
    subsections: [
      "3.1 HIPAA Compliance Matrix",
      "3.2 UAE Healthcare Regulations",
      "3.3 Data Governance Framework",
      "3.4 Audit Trail Requirements",
      "3.5 Model Governance & Explainability"
    ]
  },
  {
    id: "master" as SectionType,
    title: "4. Master Unified Diagram",
    description: "Single comprehensive diagram combining all architectural views",
    icon: GitBranch,
    subsections: [
      "4.1 Unified Platform View",
      "4.2 Complete Data Flow",
      "4.3 All RAG Systems Integration",
      "4.4 Storage & Database Topology",
      "4.5 LLM Orchestration Layer"
    ]
  }
];

const highlights = [
  { icon: Building2, label: "Multi-Facility", value: "National Scale" },
  { icon: Users, label: "5 Persona Types", value: "Role-Based Access" },
  { icon: Database, label: "4 Database Types", value: "Polyglot Persistence" },
  { icon: Brain, label: "4 RAG Engines", value: "Unified Orchestration" },
  { icon: Lock, label: "HIPAA Ready", value: "Full Compliance" },
  { icon: FileCheck, label: "Explainable AI", value: "Traceable Decisions" }
];

export const TableOfContents = ({ onNavigate }: TableOfContentsProps) => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-secondary p-8 text-primary-foreground">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold md:text-4xl">
            cds.gov-cloud.ai
          </h1>
          <p className="mt-2 text-xl opacity-90">
            Unified Clinical Intelligence & Decision Support Platform
          </p>
          <p className="mt-4 max-w-2xl text-sm opacity-80">
            Comprehensive technical architecture documentation covering board-level presentations,
            C4 reference architecture, regulatory compliance, and unified system diagrams.
          </p>
        </div>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/5" />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="border-none bg-muted/50">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-semibold">{item.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Document Sections */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Document Sections</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card 
                key={section.id}
                className="cursor-pointer transition-all hover:border-primary hover:shadow-md"
                onClick={() => onNavigate(section.id)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="mt-4 text-lg">{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {section.subsections.map((sub) => (
                      <li key={sub} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1 w-1 rounded-full bg-primary/50" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Document Info */}
      <Card className="bg-muted/30">
        <CardContent className="p-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Version</p>
              <p className="mt-1 text-sm font-semibold">2.0.0</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Last Updated</p>
              <p className="mt-1 text-sm font-semibold">January 2026</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Classification</p>
              <p className="mt-1 text-sm font-semibold">Technical Reference Architecture</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
