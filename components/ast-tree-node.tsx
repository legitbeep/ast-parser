"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ASTNodeData {
  type: string
  value?: string
  operator?: string
  left?: ASTNodeData
  right?: ASTNodeData
}

interface ASTTreeNodeProps {
  node: ASTNodeData
  depth?: number
  isLast?: boolean
  path?: string
}

const getNodeColor = (type: string) => {
  switch (type) {
    case "BinaryExpression":
      return "text-primary bg-primary/10 border-primary/20"
    case "Literal":
      return "text-secondary bg-secondary/10 border-secondary/20"
    default:
      return "text-muted-foreground bg-muted border-border"
  }
}

const getOperatorColor = (operator: string) => {
  switch (operator) {
    case "+":
    case "-":
      return "text-chart-3 bg-chart-3/10"
    case "*":
    case "/":
      return "text-chart-4 bg-chart-4/10"
    default:
      return "text-accent bg-accent/10"
  }
}

export function ASTTreeNode({ node, depth = 0, isLast = false, path = "root" }: ASTTreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const hasChildren = node.left || node.right

  return (
    <div className="font-mono text-sm relative">
      {hasChildren && isExpanded && depth > 0 && (
        <div
          className="absolute left-0 top-8 bottom-0 w-px bg-border/30"
          style={{ left: `${(depth - 1) * 20 + 10}px` }}
        />
      )}

      <div className="flex items-start gap-2 py-1 relative">
        <div className="flex items-center" style={{ width: `${depth * 20}px` }}>
          {depth > 0 && (
            <>
              <div className="w-full h-px bg-border/30 relative">
                <div className="absolute right-0 w-2 h-px bg-border/30" />
              </div>
              {/* Vertical connector */}
              <div
                className="absolute w-px h-4 bg-border/30"
                style={{ left: `${(depth - 1) * 20 + 10}px`, top: "-8px" }}
              />
            </>
          )}
        </div>

        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-center w-5 h-5 rounded-md hover:bg-muted/80 transition-all duration-200 border border-transparent hover:border-border/50 relative z-10"
          >
            {isExpanded ? (
              <ChevronDown className="w-3 h-3 text-muted-foreground transition-transform duration-200" />
            ) : (
              <ChevronRight className="w-3 h-3 text-muted-foreground transition-transform duration-200" />
            )}
          </button>
        )}

        {!hasChildren && <div className="w-5" />}

        {/* Node content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={cn(
                "px-2 py-1 rounded-md border text-xs font-medium transition-colors",
                getNodeColor(node.type),
              )}
            >
              {node.type}
            </span>

            {node.operator && (
              <span
                className={cn(
                  "px-2 py-1 rounded-md text-xs font-bold transition-colors",
                  getOperatorColor(node.operator),
                )}
              >
                operator: "{node.operator}"
              </span>
            )}

            {node.value && (
              <span className="px-2 py-1 rounded-md bg-chart-2/10 text-chart-2 text-xs font-medium border border-chart-2/20 transition-colors">
                value: "{node.value}"
              </span>
            )}
          </div>

          {hasChildren && isExpanded && (
            <div className="mt-3 space-y-2 relative">
              {node.left && (
                <div className="relative">
                  <div className="text-xs text-muted-foreground mb-1 ml-6 font-medium">left:</div>
                  <ASTTreeNode node={node.left} depth={depth + 1} isLast={!node.right} path={`${path}.left`} />
                </div>
              )}
              {node.right && (
                <div className="relative">
                  <div className="text-xs text-muted-foreground mb-1 ml-6 font-medium">right:</div>
                  <ASTTreeNode node={node.right} depth={depth + 1} isLast={true} path={`${path}.right`} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
