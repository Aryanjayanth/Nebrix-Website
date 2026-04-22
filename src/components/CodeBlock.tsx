import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface Props { code: string; language?: string; }

export const CodeBlock = ({ code, language = "lua" }: Props) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="relative group my-4">
      <div className="absolute top-3 left-4 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{language}</div>
      <button
        onClick={copy}
        className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-background/30 hover:bg-background/60 border border-border/40 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Copy code"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
      <pre className="rounded-xl bg-[hsl(var(--code-bg))] border border-border/50 px-5 pt-9 pb-5 overflow-x-auto text-sm font-mono leading-relaxed">
        <code className="text-foreground/90">{code}</code>
      </pre>
    </div>
  );
};
