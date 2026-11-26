import { Link } from "react-router";
import { UtensilsCrossed, Sparkles, LogIn, History, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/70 via-slate-50 to-orange-50/40 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* App Logo */}
        <div className="flex items-center justify-center size-20 rounded-3xl bg-primary text-primary-foreground shadow-xl shadow-primary/30 mb-6 transition-transform hover:scale-105">
          <UtensilsCrossed className="size-10" />
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
          JoToast <span className="text-primary">AI Studio</span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-600 text-sm sm:text-base max-w-lg mb-8 leading-relaxed font-sans">
          Bantuan pembuatan konten promosi video vertikal 9:16 untuk Instagram Reels & TikTok berbasis video mentah dan AI.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <Link to="/create" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto gap-2 h-12 px-7 text-sm font-semibold shadow-lg shadow-primary/25 cursor-pointer">
              <Sparkles className="size-4" />
              <span>Mulai Buat Konten AI</span>
              <ArrowRight className="size-4" />
            </Button>
          </Link>

          <Link to="/history" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto gap-2 h-12 px-6 text-sm font-semibold bg-white/80 cursor-pointer">
              <History className="size-4 text-slate-600" />
              <span>Riwayat Konten</span>
            </Button>
          </Link>

          <Link to="/login" className="w-full sm:w-auto">
            <Button variant="ghost" className="w-full sm:w-auto gap-1.5 h-12 px-4 text-xs text-slate-500 hover:text-slate-900 cursor-pointer">
              <LogIn className="size-4" />
              <span>Login</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
