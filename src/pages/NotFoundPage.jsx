import { Link } from "react-router";
import { UtensilsCrossed, Home, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/50 via-slate-50 to-orange-50/30 flex flex-col items-center justify-center p-6 text-center">
      {/* 404 Badge & Icon */}
      <div className="relative mb-6">
        <div className="size-24 rounded-3xl bg-amber-100/80 border border-amber-200 text-primary flex items-center justify-center shadow-lg shadow-primary/10">
          <UtensilsCrossed className="size-12 animate-bounce" />
        </div>
        <span className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-black tracking-wider shadow-md">
          404
        </span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-sm text-slate-500 max-w-md mb-8">
        Maaf, halaman yang Anda tuju tidak ditemukan atau alamat URL yang Anda masukkan salah.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        <Link to="/" className="w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto gap-2 h-10 px-5 text-xs font-semibold cursor-pointer">
            <Home className="size-4" />
            <span>Kembali ke Beranda</span>
          </Button>
        </Link>

        <Link to="/create" className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto gap-2 h-10 px-5 text-xs font-semibold shadow-md shadow-primary/20 cursor-pointer">
            <Sparkles className="size-4" />
            <span>Buka Studio Konten</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
