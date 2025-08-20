"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, RotateCcw, Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface CodeInputProps {
  onParse: (expression: string) => void
  isLoading?: boolean
}

const exampleExpressions = ["2 + 3 * 4", "(5 + 3) * 2", "10 / 2 + 3", "2 * (3 + 4) - 1", "((2 + 3) * 4) / 5"]

export function CodeInput({ onParse, isLoading = false }: CodeInputProps) {
  const [expression, setExpression] = useState("2 + 3 * 4")
  const { toast } = useToast()

  const handleParse = () => {
    if (expression.trim()) {
      onParse(expression.trim())
    }
  }

  const handleReset = () => {
    setExpression("")
  }

  const handleExampleClick = (example: string) => {
    setExpression(example)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(expression)
      toast({
        title: "Copied!",
        description: "Expression copied to clipboard",
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Could not copy expression to clipboard",
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <div className="w-2 h-2 rounded-full bg-primary" />
          Expression Input
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="expression" className="text-sm font-medium text-muted-foreground">
            Enter mathematical expression:
          </label>
          <Textarea
            id="expression"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="Enter your expression here... (e.g., 2 + 3 * 4)"
            className="min-h-[120px] font-mono text-sm resize-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault()
                handleParse()
              }
            }}
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={handleParse} disabled={!expression.trim() || isLoading} className="flex-1">
            <Play className="w-4 h-4 mr-2" />
            {isLoading ? "Parsing..." : "Parse"}
          </Button>
          <Button variant="outline" onClick={handleReset} disabled={isLoading}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" onClick={handleCopy} disabled={!expression.trim()}>
            <Copy className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Try these examples:</label>
          <div className="grid grid-cols-1 gap-2">
            {exampleExpressions.map((example, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                onClick={() => handleExampleClick(example)}
                className="justify-start font-mono text-xs h-8 px-3"
              >
                {example}
              </Button>
            ))}
          </div>
        </div>

        <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-md">
          <p className="font-medium mb-1">Supported operations:</p>
          <p>• Addition (+), Subtraction (-)</p>
          <p>• Multiplication (*), Division (/)</p>
          <p>• Parentheses for grouping</p>
          <p>• Numbers (integers and decimals)</p>
        </div>
      </CardContent>
    </Card>
  )
}
