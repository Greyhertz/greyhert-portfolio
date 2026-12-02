// components/print-button.tsx
"use client";

import { Printer } from "lucide-react";
import { Button } from "./ui/button";

export function PrintButton() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => window.print()}
      className="gap-2 cursor-pointer"
    >
      <Printer className="h-4 w-4" />
      <span>Print / Save CV</span>
    </Button>
  );
}