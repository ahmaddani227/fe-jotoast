import { useState } from "react";
import { Link } from "react-router";
import { Download, ThumbsUp, ThumbsDown, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VerticalVideoPreview } from "@/components/content/VerticalVideoPreview";
import { CopyableTextCard } from "@/components/content/CopyableTextCard";

export default function ContentResultPage() {
  const [rating, setRating] = useState(null); // 'like' | 'dislike' | null

  const mockResult = {
    productName: "JoToast Beef Egg Mayo Supreme",
    status: "Success",
    generatedAt: "25 November 2026, 17:30 WIB",
    duration: "00:28 detik",
    resolution: "720 × 1280 (9:16 Vertikal)",
    voiceoverScript:
      "Siapa bilang sarapan nikmat harus ribet? Cobain JoToast Beef Egg Mayo Supreme! Roti panggang ekstra renyah dengan keju lumer dan daging sapi bumbu lada hitam yang gurih nampol. Ditambah saus rahasia creamy khas JoToast, dijamin bikin harimu makin berenergi. Mampir ke outlet JoToast sekarang atau pesan via aplikasi online kesayanganmu!",
    caption:
      "Perpaduan garingnya roti panggang + gurihnya daging sapi & lelehan keju lumer emang nggak pernah salah! 🍞🥩🍳\n\nYuk sarapan & santai sore bareng JoToast Beef Egg Mayo Supreme. Pas banget buat nemenin hari kamu yang produktif!\n\n📍 Tersedia di seluruh outlet JoToast\n🛵 Pesan lewat GrabFood / GoFood / ShopeeFood\n\n#JoToast #ToastKekinian #KulinerHits #SarapanEnak #Foodie #JajananViral",
  };

  const handleDownload = () => {
    alert("Memulai pengunduhan video: jotoast_beef_egg_mayo_9x16.mp4");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              to="/create"
              className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
            >
              <ArrowLeft className="size-3" /> Buat Konten Lain
            </Link>
            <span className="text-slate-300">•</span>
            <Badge
              variant="outline"
              className="text-[10px] bg-emerald-50 text-emerald-700 border-emerald-200"
            >
              FR-05 & FR-06
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Hasil Konten Promosi Siap
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Video vertikal 9:16 dengan naskah dan caption siap diunggah ke Instagram Reels & TikTok.
          </p>
        </div>

        {/* Action Button: Download Video */}
        <Button
          onClick={handleDownload}
          className="gap-2 h-11 sm:h-10 px-6 shadow-md shadow-primary/20 text-xs sm:text-sm font-semibold cursor-pointer w-full sm:w-auto shrink-0"
        >
          <Download className="size-4" />
          <span>Unduh Video (720x1280)</span>
        </Button>
      </div>

      {/* Main Grid: Video Player (9:16) & Copyable Materials */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: 9:16 Vertical Video Player Container */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <VerticalVideoPreview
            headerTitle="Preview Video Vertikal"
            badgeLabel="9:16 (720x1280)"
            productName={mockResult.productName}
            audioTitle="Musik Latar Nusantara Beat • 28s"
            duration="00:28"
            resolution="HD 720p"
            formatLabel="Format: MP4 (H.264)"
            downloadButtonText="Simpan File"
            onDownload={handleDownload}
          />
        </div>

        {/* Right Column: Naskah Promosi & Caption Media Sosial */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Naskah Promosi (Voiceover Script) */}
          <CopyableTextCard
            title="Naskah Suara (Voiceover Script)"
            description="Digunakan untuk narasi audio atau pembacaan konten oleh kreator."
            content={mockResult.voiceoverScript}
            variant="amber"
            copyLabel="Salin Naskah"
            ariaLabel="Salin naskah suara ke papan klip"
          />

          {/* Caption Media Sosial */}
          <CopyableTextCard
            title="Caption Instagram Reels & TikTok"
            description="Lengkap dengan hook, call to action, dan rekomendasi hashtag."
            content={mockResult.caption}
            variant="slate"
            copyLabel="Salin Caption"
            ariaLabel="Salin caption media sosial ke papan klip"
          />

          {/* Rating Kesesuaian (FR-05) */}
          <Card className="border-slate-200/80 shadow-xs bg-slate-50/50">
            <CardContent className="py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
              <div>
                <p className="font-semibold text-slate-800">
                  Apakah hasil konten ini memuaskan?
                </p>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Umpan balik Anda membantu meningkatkan kualitas analisis AI.
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button
                  variant={rating === "like" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setRating("like")}
                  className="text-xs h-9 sm:h-8 gap-1.5 cursor-pointer flex-1 sm:flex-none"
                >
                  <ThumbsUp className="size-3.5" />
                  <span>Sesuai</span>
                </Button>
                <Button
                  variant={rating === "dislike" ? "destructive" : "outline"}
                  size="sm"
                  onClick={() => setRating("dislike")}
                  className="text-xs h-9 sm:h-8 gap-1.5 cursor-pointer flex-1 sm:flex-none"
                >
                  <ThumbsDown className="size-3.5" />
                  <span>Kurang Sesuai</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
