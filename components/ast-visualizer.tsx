"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ASTTreeNode } from "./ast-tree-node"
import { Download, TreePine } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ASTVisualizerProps {
  ast: any
  expression: string
  error?: string
}

export function ASTVisualizer({ ast, expression, error }: ASTVisualizerProps) {
  const { toast } = useToast()

  const handleDownload = () => {
    try {
      const data = {
        expression,
        ast,
        timestamp: new Date().toISOString(),
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `ast-${expression.replace(/[^a-zA-Z0-9]/g, "_")}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: "Downloaded!",
        description: "AST data saved as JSON file",
      })
    } catch (err) {
      toast({
        title: "Download failed",
        description: "Could not download AST data",
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <TreePine className="w-5 h-5 text-primary" />
            AST Visualization
          </CardTitle>
          {ast && !error && (
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download JSON
            </Button>
          )}
        </div>
        {expression && (
          <div className="text-sm text-muted-foreground">
            Expression: <code className="bg-muted px-2 py-1 rounded font-mono">{expression}</code>
          </div>
        )}
      </CardHeader>
      <CardContent>
        {error ? (
          <div className="flex items-center justify-center h-64 text-center">
            <div className="space-y-2">
              <div className="text-destructive font-medium">Parse Error</div>
              <div className="text-sm text-muted-foreground max-w-md">{error}</div>
            </div>
          </div>
        ) : ast ? (
          <div className="space-y-4">
            <div className="bg-muted/30 rounded-lg p-4 max-h-[600px] overflow-auto">
              <ASTTreeNode node={ast} />
            </div>
            <div className="text-xs text-muted-foreground">Click the chevron icons to expand/collapse nodes</div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-64 text-center">
            <div className="space-y-2">
              <TreePine className="w-12 h-12 text-muted-foreground mx-auto" />
              <div className="text-muted-foreground">
                Enter an expression and click "Parse" to see the AST visualization
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
