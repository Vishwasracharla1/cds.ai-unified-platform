import { cn } from "@/lib/utils";
import type { SectionType } from "@/pages/Index";
import { 
  FileText, 
  Layers, 
  Shield, 
  GitBranch, 
  LayoutDashboard 
} from "lucide-react";

interface NavigationProps {
  activeSection: SectionType;
  onNavigate: (section: SectionType) => void;
}

const navItems: { id: SectionType; label: string; icon: React.ElementType }[] = [
  { id: "toc", label: "Contents", icon: FileText },
  { id: "board", label: "Board-Level", icon: LayoutDashboard },
  { id: "c4", label: "C4 Architecture", icon: Layers },
  { id: "regulatory", label: "Regulatory", icon: Shield },
  { id: "master", label: "Master Diagram", icon: GitBranch },
];

export const ArchitectureNavigation = ({ activeSection, onNavigate }: NavigationProps) => {
  return (
    <nav className="sticky top-16 z-40 w-full border-b bg-muted/50 no-print">
      <div className="container px-4">
        <div className="flex items-center gap-1 overflow-x-auto py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all",
                  "hover:bg-card hover:text-primary",
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
