import { cn } from "@/lib/utils";
import { Fragment, type ReactNode } from "react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function renderContent(content: string): ReactNode {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let bulletItems: string[] = [];

  const flushBullets = () => {
    if (bulletItems.length) {
      blocks.push(
        <ul
          key={`ul-${blocks.length}`}
          className="my-2 list-disc space-y-1.5 pl-5"
        >
          {bulletItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      bulletItems = [];
    }
  };

  for (const line of lines) {
    const bullet = line.match(/^\s*[*•-]\s+(.*)$/);
    if (bullet) {
      bulletItems.push(bullet[1]);
    } else {
      flushBullets();
      if (line.trim()) {
        blocks.push(
          <p key={`p-${blocks.length}`} className="whitespace-pre-wrap">
            {renderInline(line)}
          </p>,
        );
      }
    }
  }
  flushBullets();

  return <div className="space-y-2">{blocks}</div>;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex w-full animate-in fade-in slide-in-from-bottom-3 duration-500",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      <div
        className={cn(
          "flex items-start gap-3",
          isUser ? "flex-row-reverse" : "",
        )}
      >
        {!isUser && (
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
            <span className="text-xs font-semibold text-primary">AI</span>
          </div>
        )}
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-[15px] leading-relaxed max-w-[80%]",
            isUser
              ? "flex items-center justify-center bg-primary text-primary-foreground shadow-[0_4px_16px_-4px_hsl(var(--primary)/0.3)]"
              : "bg-muted/60 backdrop-blur-sm border border-border/40 text-foreground shadow-sm",
          )}
        >
          {isUser ? content : renderContent(content)}
        </div>
      </div>
    </div>
  );
}
