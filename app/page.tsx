"use client";

import { useState } from "react";
import { CodeInput } from "@/components/code-input";
import { ASTVisualizer } from "@/components/ast-visualizer";
import { Toaster } from "@/components/ui/toaster";
import { ThemeToggle } from "@/components/theme-toggle";
import { Parser } from "@/lib/ast-parser";

export default function Home() {
  const [ast, setAst] = useState<any>(null);
  const [expression, setExpression] = useState("");
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const handleParse = async (expr: string) => {
    setIsLoading(true);
    setError("");
    setExpression(expr);

    try {
      // Small delay to show loading state
      await new Promise((resolve) => setTimeout(resolve, 100));

      const parser = new Parser();
      const result = parser.parse(expr);
      setAst(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown parsing error");
      setAst(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">
                  AST
                </span>
              </div>
              <div>
                <h1 className="text-xl font-bold">AST Parser</h1>
                <p className="text-sm text-muted-foreground">
                  Visualize your mathematical expressions as Abstract Syntax
                  Trees
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-140px)]">
          {/* Left Panel - Input */}
          <div className="flex flex-col">
            <CodeInput onParse={handleParse} isLoading={isLoading} />
          </div>

          {/* Right Panel - Visualization */}
          <div className="flex flex-col">
            <ASTVisualizer ast={ast} expression={expression} error={error} />
          </div>
        </div>
      </main>

      <Toaster />
    </div>
  );
}
