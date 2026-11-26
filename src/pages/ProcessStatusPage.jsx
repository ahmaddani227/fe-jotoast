import { useState } from "react";
import { useNavigate } from "react-router";
import {
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function ProcessStatusPage() {
  const navigate = useNavigate();

  // Status steps: Waiting (0) -> Processing (35) -> Rendering (75) -> Success (100)
  const [currentStepIndex, setCurrentStepIndex] = useState(1);
  const [progressVal, setProgressVal] = useState(45);
  const [isFailedMode, setIsFailedMode] = useState(false);

  const steps = [
    { title: "Waiting", label: "Menunggu Antrean Server", desc: "File video sedang diverifikasi & disiapkan" },
    { title: "Processing", label: "Analisis AI Gemini", desc: "AI mendeteksi momen terbaik & menulis naskah promosi" },
    { title: "Rendering", label: "Rendering Video FFmpeg", desc: "Memotong video, sinkronisasi audio & musik latar vertikal 9:16" },
    { title: "Success", label: "Selesai", desc: "Video siap dipratinjau dan diunduh" },
  ];

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="text-center flex flex-col items-center gap-1.5">
        <Badge variant="outline" className="text-xs bg-amber-50 text-amber-800 border-amber-200">
          FR-04 Status Pemrosesan AI
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {isFailedMode ? "Pemrosesan Terkendala" : "AI Sedang Memproses Konten Anda"}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          {isFailedMode
            ? "Terjadi kendala saat merender video. Anda dapat mengulang proses."
            : "Halaman ini memperbarui status secara otomatis. Anda tidak perlu memuat ulang halaman."}
        </p>
      </div>

      {/* Main Status Card */}
      <Card className="border-slate-200/80 shadow-md">
        <CardContent className="pt-6 flex flex-col gap-6">
          {/* Failure Alert (if in failed mode) */}
          {isFailedMode ? (
            <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-800 flex flex-col gap-2.5 animate-in fade-in">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <AlertCircle className="size-5 text-red-600 shrink-0" />
                <span>Gagal Merender Video (Error Kode: FF-RENDER-500)</span>
              </div>
              <p className="text-xs text-red-700 leading-relaxed">
                Layanan rendering mengalami batas waktu tunggu (timeout). Silakan klik tombol Coba Lagi di bawah.
              </p>
              <div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsFailedMode(false);
                    setCurrentStepIndex(1);
                    setProgressVal(45);
                  }}
                  className="text-xs bg-white text-red-700 border-red-300 hover:bg-red-50 cursor-pointer h-9"
                >
                  <RefreshCw className="size-3.5 mr-1" />
                  Coba Lagi (Retry)
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Progress Bar & Percentage */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-2">
                    <RefreshCw className="size-3.5 text-primary animate-spin" />
                    Status: {steps[currentStepIndex].label}
                  </span>
                  <span className="text-primary font-bold">{progressVal}%</span>
                </div>
                <Progress value={progressVal} className="h-2.5" />
              </div>

              {/* Stepper Steps */}
              <div className="flex flex-col gap-3 pt-2">
                {steps.map((step, idx) => {
                  const isDone = idx < currentStepIndex;
                  const isCurrent = idx === currentStepIndex;

                  return (
                    <div
                      key={step.title}
                      className={`flex items-start gap-3.5 p-3 sm:p-3.5 rounded-xl border transition-all ${
                        isCurrent
                          ? "bg-amber-50/50 border-amber-300 shadow-2xs"
                          : isDone
                          ? "bg-slate-50/50 border-slate-200 opacity-90"
                          : "border-transparent opacity-40"
                      }`}
                    >
                      <div
                        className={`size-7 sm:size-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : isCurrent
                            ? "bg-primary text-primary-foreground animate-pulse"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="size-4" /> : idx + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-xs sm:text-sm font-bold text-slate-800">
                            {step.label}
                          </p>
                          {isCurrent && (
                            <Badge variant="secondary" className="text-[10px] bg-primary/10 text-primary border-transparent">
                              Aktif
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Interactive Mock Slicing Controls */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
            <span className="text-slate-400 font-medium text-xs">Simulasi Tampilan Slicing:</span>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsFailedMode(false);
                  setCurrentStepIndex(0);
                  setProgressVal(15);
                }}
                className="text-[11px] h-8 px-2.5 cursor-pointer flex-1 sm:flex-none"
              >
                Waiting
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsFailedMode(false);
                  setCurrentStepIndex(1);
                  setProgressVal(45);
                }}
                className="text-[11px] h-8 px-2.5 cursor-pointer flex-1 sm:flex-none"
              >
                Processing AI
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsFailedMode(false);
                  setCurrentStepIndex(2);
                  setProgressVal(80);
                }}
                className="text-[11px] h-8 px-2.5 cursor-pointer flex-1 sm:flex-none"
              >
                Rendering
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsFailedMode(true)}
                className="text-[11px] h-8 px-2.5 text-red-600 hover:bg-red-50 cursor-pointer flex-1 sm:flex-none"
              >
                Gagal (Error)
              </Button>
              <Button
                size="sm"
                onClick={() => navigate("/result")}
                className="text-[11px] h-8 px-3 bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer w-full sm:w-auto"
              >
                <span>Lihat Hasil</span>
                <ArrowRight className="size-3 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
