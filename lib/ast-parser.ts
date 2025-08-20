const NODE_TYPES = {
  LITERAL: "Literal",
  BINARY_EXPRESSION: "BinaryExpression",
};

const TOKEN_TYPES = {
  NUMBER: "Number",
  OPERATOR: "Operator",
  BRACKETS: "Brackets",
};

class ASTNode {
  type: string;
  value?: string;
  left?: ASTNode;
  right?: ASTNode;
  operator?: string;

  constructor({
    type,
    left = null,
    right = null,
    operator = null,
    value = null,
  }: {
    type: string;
    left?: ASTNode | null;
    right?: ASTNode | null;
    operator?: string | null;
    value?: string | null;
  }) {
    this.type = type;
    switch (type) {
      case NODE_TYPES.LITERAL:
        this.value = value || undefined;
        break;
      case NODE_TYPES.BINARY_EXPRESSION:
        this.left = left || undefined;
        this.right = right || undefined;
        this.operator = operator || undefined;
        break;
      default:
        return;
    }
  }
}

class Parser {
  tokenIndex = 0;
  AST: ASTNode | null = null;
  tokens: Array<{ type: string; value: string }> = [];

  currentToken() {
    return this.tokens[this.tokenIndex] ?? null;
  }

  tokenizer(str = "") {
    return (
      str
        .replace(/\s+/g, "")
        .match(/\d+\.?\d*|[+\-/*()]/g)
        ?.map((token) => {
          if (/\d+\.?\d*/.test(token))
            return {
              type: TOKEN_TYPES.NUMBER,
              value: token,
            };
          if (/[+\-/*]/.test(token))
            return {
              type: TOKEN_TYPES.OPERATOR,
              value: token,
            };
          return {
            type: TOKEN_TYPES.BRACKETS,
            value: token,
          };
        }) || []
    );
  }

  consume(expected: string | null = null) {
    const value = this.currentToken();

    if (expected && value?.value !== expected)
      throw Error(`Expected ${expected}, got ${value?.value}`);

    this.tokenIndex++;
    return value;
  }

  parseExpression(): ASTNode {
    let left = this.parseTerm();
    while (
      this.currentToken() &&
      ["+", "-"].includes(this.currentToken()!.value)
    ) {
      const operator = this.consume();
      const right = this.parseTerm();
      left = new ASTNode({
        left,
        right,
        operator: operator!.value,
        type: NODE_TYPES.BINARY_EXPRESSION,
      });
    }
    return left;
  }

  parseTerm(): ASTNode {
    let left = this.parseFactor();
    while (
      this.currentToken() &&
      ["*", "/"].includes(this.currentToken()!.value)
    ) {
      const operator = this.consume();
      const right = this.parseFactor();
      left = new ASTNode({
        left,
        right,
        operator: operator!.value,
        type: NODE_TYPES.BINARY_EXPRESSION,
      });
    }
    return left;
  }

  parseFactor(): ASTNode {
    const token = this.currentToken();

    if (!token) {
      throw new Error("Unexpected end of input");
    }

    if (token.type === TOKEN_TYPES.NUMBER) {
      this.consume();
      return new ASTNode({
        type: NODE_TYPES.LITERAL,
        value: token.value,
      });
    }
    if (token.value === "(") {
      this.consume();
      const node = this.parseExpression();
      this.consume(")");
      return node;
    }

    throw new Error(`Unexpected token: ${token.value}`);
  }

  parse(expression: string) {
    this.tokens = this.tokenizer(expression);
    this.tokenIndex = 0;
    this.AST = this.parseExpression();
    return this.AST;
  }
}

export { Parser, NODE_TYPES, TOKEN_TYPES, ASTNode };
