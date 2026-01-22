import { useState } from "react";
import { ArchitectureNavigation } from "@/components/architecture/ArchitectureNavigation";
import { BoardLevelSlides } from "@/components/architecture/BoardLevelSlides";
import { C4Architecture } from "@/components/architecture/C4Architecture";
import { RegulatoryDocumentation } from "@/components/architecture/RegulatoryDocumentation";
import { MasterDiagram } from "@/components/architecture/MasterDiagram";
import { TableOfContents } from "@/components/architecture/TableOfContents";
import { DocumentHeader } from "@/components/architecture/DocumentHeader";

export type SectionType = "toc" | "board" | "c4" | "regulatory" | "master";

const Index = () => {
  const [activeSection, setActiveSection] = useState<SectionType>("toc");

  const renderSection = () => {
    switch (activeSection) {
      case "toc":
        return <TableOfContents onNavigate={setActiveSection} />;
      case "board":
        return <BoardLevelSlides />;
      case "c4":
        return <C4Architecture />;
      case "regulatory":
        return <RegulatoryDocumentation />;
      case "master":
        return <MasterDiagram />;
      default:
        return <TableOfContents onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DocumentHeader />
      <ArchitectureNavigation 
        activeSection={activeSection} 
        onNavigate={setActiveSection} 
      />
      <main className="container mx-auto px-4 py-8 arch-scrollbar">
        {renderSection()}
      </main>
    </div>
  );
};

export default Index;
