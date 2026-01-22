import { FileText, Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export const DocumentHeader = () => {
  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    // Create a blob with the current page HTML
    const htmlContent = document.documentElement.outerHTML;
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cds-gov-cloud-architecture.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">cds.gov-cloud.ai</h1>
            <p className="text-xs text-muted-foreground">Technical Architecture Documentation</p>
          </div>
        </div>
        <div className="flex items-center gap-2 no-print">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button variant="default" size="sm" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export HTML
          </Button>
        </div>
      </div>
    </header>
  );
};
