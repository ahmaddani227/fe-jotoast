import { Video, Film, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function VerticalVideoPreview({
  headerTitle = "Preview Video Vertikal",
  badgeLabel = "9:16 (720x1280)",
  productName,
  audioTitle = "Musik Latar Nusantara Beat • 28s",
  duration = "00:28",
  resolution = "HD 720p",
  formatLabel = "Format: MP4 (H.264)",
  downloadButtonText = "Simpan File",
  backgroundClass,
  onDownload,
  className,
}) {
  return (
    <Card
      className={cn(
        "w-full max-w-[290px] sm:max-w-xs md:max-w-sm border-slate-200/80 shadow-md overflow-hidden bg-slate-950 text-white",
        className
      )}
    >
      {/* Card Header Bar */}
      <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Film className="size-4 text-primary" />
          <span className="font-semibold text-slate-200">{headerTitle}</span>
        </div>
        <Badge variant="outline" className="text-[10px] text-slate-300 border-slate-700">
          {badgeLabel}
        </Badge>
      </div>

      {/* Video Player 9:16 Aspect Area */}
      <div
        className={cn(
          "relative aspect-[9/16] w-full flex flex-col items-center justify-center p-6 text-center overflow-hidden group",
          backgroundClass ? `bg-gradient-to-br ${backgroundClass}` : "bg-slate-900"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 pointer-events-none transition-colors",
            backgroundClass
              ? "bg-black/40 group-hover:bg-black/30"
              : "bg-gradient-to-t from-black/80 via-transparent to-black/30"
          )}
        />

        {/* Decorative Simulation Content */}
        <div className="relative z-10 flex flex-col gap-3">
          <div
            className={cn(
              "size-16 rounded-full flex items-center justify-center shadow-lg mx-auto group-hover:scale-110 transition-transform cursor-pointer",
              backgroundClass
                ? "bg-white/20 backdrop-blur-md text-white"
                : "bg-primary/90 text-primary-foreground"
            )}
          >
            <Video className="size-8" />
          </div>
          <div>
            <p className="font-bold text-sm text-white drop-shadow-md">
              {productName}
            </p>
            {audioTitle && (
              <p
                className={cn(
                  "text-xs drop-shadow-sm font-medium mt-0.5",
                  backgroundClass ? "text-amber-200" : "text-amber-300"
                )}
              >
                {audioTitle}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Time & Resolution Badge */}
        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-[11px] text-slate-300">
          <span>00:00 / {duration}</span>
          <span className="bg-white/20 px-2 py-0.5 rounded text-[10px]">{resolution}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs">
        <span className="text-slate-400 text-[11px]">{formatLabel}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDownload}
          className="text-xs text-amber-400 hover:text-amber-300 hover:bg-slate-800 h-8 gap-1 cursor-pointer"
        >
          <Download className="size-3.5" />
          <span>{downloadButtonText}</span>
        </Button>
      </div>
    </Card>
  );
}
