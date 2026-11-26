import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, Download, Film, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { VerticalVideoPreview } from "@/components/content/VerticalVideoPreview";
import { CopyableTextCard } from "@/components/content/CopyableTextCard";
import { MOCK_HISTORY_ITEMS } from "@/data/mockData";

export default function ContentHistoryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find item by id
  const item = MOCK_HISTORY_ITEMS.find((h) => h.id === id);

  // Explicit handling when item is not found
  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
        <div className="size-14 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
          <Film className="size-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Riwayat Konten Tidak Ditemukan
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">
            Konten riwayat dengan ID "{id}" tidak ditemukan atau telah dihapus.
          </p>
        </div>
        <Link to="/history">
          <Button variant="outline" className="gap-2 text-xs h-10 px-4">
            <ArrowLeft className="size-3.5" />
            <span>Kembali ke Riwayat</span>
          </Button>
        </Link>
      </div>
    );
  }

  const handleCreateVariation = () => {
    // Fill session with this item's info for variation
    sessionStorage.setItem(
      "currentContentJob",
      JSON.stringify({
        productName: item.title,
        description: item.description,
        promotionGoal: item.promotionGoal,
        contentType: item.contentType,
        platform: item.platform,
        videoStyle: item.style,
      })
    );
    navigate("/create");
  };

  const handleDeleteHistory = () => {
    alert(`Riwayat "${item.title}" berhasil dihapus.`);
    navigate("/history");
  };

  const handleDownload = () => {
    alert(`Mengunduh file video untuk ${item.title}`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              to="/history"
              className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
            >
              <ArrowLeft className="size-3" /> Kembali ke Riwayat
            </Link>
            <span className="text-slate-300">•</span>
            <Badge
              variant="outline"
              className="text-[10px] bg-amber-50 text-amber-800 border-amber-200"
            >
              FR-07 Detail Riwayat
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {item.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Dibuat pada {item.createdAt} • Durasi {item.duration} • Rasio Vertikal 9:16
          </p>
        </div>

        {/* Action Buttons: Buat Variasi, Unduh, Hapus */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          {/* Buat Variasi (FR-07 poin 5) */}
          <Button
            variant="outline"
            onClick={handleCreateVariation}
            className="h-10 text-xs gap-1.5 border-primary/30 text-primary hover:bg-primary/5 cursor-pointer w-full sm:w-auto"
          >
            <Sparkles className="size-3.5" />
            <span>Buat Variasi Konten</span>
          </Button>

          {/* Unduh Video (FR-07 poin 4) */}
          <Button
            onClick={handleDownload}
            className="h-10 text-xs gap-1.5 font-semibold shadow-xs cursor-pointer w-full sm:w-auto"
          >
            <Download className="size-3.5" />
            <span>Unduh Video</span>
          </Button>

          {/* Hapus Riwayat dengan AlertDialog */}
          <AlertDialog>
            <AlertDialogTrigger
              className="h-10 px-3 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer w-full sm:w-auto"
              title={`Hapus riwayat ${item.title}`}
              aria-label={`Hapus riwayat ${item.title}`}
            >
              <Trash2 className="size-3.5" />
              <span>Hapus</span>
            </AlertDialogTrigger>
            <AlertDialogContent className="sm:max-w-md">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-base text-slate-900">
                  Hapus Riwayat Konten?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-xs text-slate-500">
                  Apakah Anda yakin ingin menghapus <b>"{item.title}"</b> dari riwayat? File video dan materi naskah tidak dapat diakses kembali.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="flex-col-reverse sm:flex-row gap-2 sm:gap-0">
                <AlertDialogCancel className="text-xs h-9 cursor-pointer w-full sm:w-auto">
                  Batal
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteHistory}
                  className="text-xs h-9 bg-destructive text-white hover:bg-destructive/90 cursor-pointer w-full sm:w-auto"
                >
                  Ya, Hapus Permanen
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Main Grid: Player 9:16 (Left) & Metadata + Script + Caption (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Video Player Container */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <VerticalVideoPreview
            headerTitle="Video Promosi 9:16"
            badgeLabel="720 × 1280 HD"
            productName={item.title}
            audioTitle={`${item.platform} • ${item.duration}`}
            duration={item.duration}
            resolution="MP4 Vertikal"
            formatLabel={`Gaya: ${item.style}`}
            downloadButtonText="Simpan File"
            backgroundClass={item.thumbnailBg}
            onDownload={handleDownload}
          />
        </div>

        {/* Right Column: Metadata, Naskah & Caption */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Metadata Card */}
          <Card className="border-slate-200/80 shadow-xs">
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-base font-bold text-slate-800">
                Informasi & Konsep Konten
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Parameter produk dan tujuan promosi yang digunakan saat generasi.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4 flex flex-col gap-3 text-xs">
              <div>
                <span className="text-slate-400 font-medium">Deskripsi Menu:</span>
                <p className="text-slate-700 mt-0.5 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.promotionGoal && (
                <div>
                  <span className="text-slate-400 font-medium">Tujuan Promosi:</span>
                  <p className="text-slate-700 mt-0.5 font-sans leading-relaxed">
                    {item.promotionGoal}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge variant="outline" className="text-xs bg-slate-50">
                  Jenis: {item.contentType}
                </Badge>
                <Badge variant="outline" className="text-xs bg-slate-50">
                  Platform: {item.platform}
                </Badge>
                <Badge variant="outline" className="text-xs bg-slate-50">
                  Gaya: {item.style}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Naskah Suara (Voiceover Script) */}
          <CopyableTextCard
            title="Naskah Suara (Voiceover Script)"
            description="Naskah narasi audio promosi yang disinkronisasikan ke video."
            content={item.voiceoverScript}
            variant="amber"
            copyLabel="Salin Naskah"
            ariaLabel="Salin naskah suara ke papan klip"
          />

          {/* Caption Media Sosial */}
          <CopyableTextCard
            title="Caption Media Sosial"
            description="Teks caption postingan siap salin untuk Instagram & TikTok."
            content={item.caption}
            variant="slate"
            copyLabel="Salin Caption"
            ariaLabel="Salin caption media sosial ke papan klip"
          />
        </div>
      </div>
    </div>
  );
}
