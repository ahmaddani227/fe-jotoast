import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { useClipboard } from "@/hooks/useClipboard";
import { cn } from "@/lib/utils";

export function CopyableTextCard({
  title,
  description,
  content,
  variant = "slate", // "amber" | "slate"
  copyLabel = "Salin Teks",
  copiedLabel = "Tersalin!",
  ariaLabel,
  className,
}) {
  const { copied, copy } = useClipboard();

  return (
    <Card className={cn("border-slate-200/80 shadow-xs", className)}>
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div>
          <CardTitle className="text-base font-bold text-slate-800">
            {title}
          </CardTitle>
          {description && (
            <CardDescription className="text-xs text-slate-500">
              {description}
            </CardDescription>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => copy(content)}
          aria-label={ariaLabel || `${copyLabel} ke papan klip`}
          className="text-xs h-9 sm:h-8 gap-1.5 cursor-pointer w-full sm:w-auto shrink-0"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-600" />
              <span className="text-emerald-600 font-semibold">{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>{copyLabel}</span>
            </>
          )}
        </Button>
      </CardHeader>
      <CardContent className="pt-4">
        <div
          className={cn(
            "p-3.5 rounded-lg text-xs sm:text-sm text-slate-800 leading-relaxed font-sans",
            variant === "amber"
              ? "bg-amber-50/50 border border-amber-200/60"
              : "bg-slate-50 border border-slate-200 whitespace-pre-line"
          )}
        >
          {variant === "amber" ? `"${content}"` : content}
        </div>
      </CardContent>
    </Card>
  );
}
