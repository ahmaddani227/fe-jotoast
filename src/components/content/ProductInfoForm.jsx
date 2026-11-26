import { AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function ProductInfoForm({
  formData,
  errors = {},
  onInputChange,
  onSelectChange,
}) {
  return (
    <Card className="border-slate-200/80 shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold text-slate-800">
              1. Informasi Produk & Promosi
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Konteks yang digunakan AI Gemini untuk merancang narasi naskah dan caption.
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs bg-amber-50/60 border-amber-200 text-amber-800">
            FR-02
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 pt-4">
        {/* Nama Produk / Menu */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="productName" className="text-xs font-semibold text-slate-700">
              Nama Menu / Produk <span className="text-destructive">*</span>
            </Label>
            <span className="text-[11px] text-slate-400 hidden xs:inline">
              Contoh: Toast Beef, Es Kopi
            </span>
          </div>
          <Input
            id="productName"
            name="productName"
            value={formData.productName}
            onChange={onInputChange}
            placeholder="Masukkan nama menu (cth: JoToast Beef Egg Mayo)"
            aria-invalid={!!errors.productName}
            className={cn(
              "text-sm h-10",
              errors.productName && "border-destructive focus-visible:ring-destructive/30"
            )}
          />
          {errors.productName && (
            <p className="text-xs text-destructive font-medium flex items-center gap-1 mt-1">
              <AlertCircle className="size-3.5 shrink-0" />
              <span>{errors.productName}</span>
            </p>
          )}
        </div>

        {/* Deskripsi Produk */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="description" className="text-xs font-semibold text-slate-700">
              Deskripsi Detail Produk <span className="text-destructive">*</span>
            </Label>
            <span className="text-[11px] text-slate-400 hidden xs:inline">
              Rasa, tekstur, bahan utama
            </span>
          </div>
          <Textarea
            id="description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={onInputChange}
            placeholder="Jelaskan keistimewaan rasa, kelembutan roti, saus khas, dll."
            aria-invalid={!!errors.description}
            className={cn(
              "text-sm resize-none",
              errors.description && "border-destructive focus-visible:ring-destructive/30"
            )}
          />
          {errors.description && (
            <p className="text-xs text-destructive font-medium flex items-center gap-1 mt-1">
              <AlertCircle className="size-3.5 shrink-0" />
              <span>{errors.description}</span>
            </p>
          )}
        </div>

        {/* Tujuan Promosi */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="promotionGoal" className="text-xs font-semibold text-slate-700">
              Tujuan Promosi / Call to Action <span className="text-destructive">*</span>
            </Label>
            <span className="text-[11px] text-slate-400 hidden xs:inline">
              Target pesan promosi
            </span>
          </div>
          <Textarea
            id="promotionGoal"
            name="promotionGoal"
            rows={2}
            value={formData.promotionGoal}
            onChange={onInputChange}
            placeholder="Misal: Ajak pelanggan mampir sarapan, order via GoFood/ShopeeFood, promo weekend."
            aria-invalid={!!errors.promotionGoal}
            className={cn(
              "text-sm resize-none",
              errors.promotionGoal && "border-destructive focus-visible:ring-destructive/30"
            )}
          />
          {errors.promotionGoal && (
            <p className="text-xs text-destructive font-medium flex items-center gap-1 mt-1">
              <AlertCircle className="size-3.5 shrink-0" />
              <span>{errors.promotionGoal}</span>
            </p>
          )}
        </div>

        {/* Options Row: Jenis Konten, Platform, Gaya Video */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {/* Jenis Konten */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="contentType" className="text-xs font-semibold text-slate-700">
              Jenis Konten
            </Label>
            <Select
              value={formData.contentType}
              onValueChange={(val) => onSelectChange("contentType", val)}
            >
              <SelectTrigger
                id="contentType"
                className="w-full h-10 px-3 text-xs bg-white border-slate-200 shadow-xs cursor-pointer"
              >
                <SelectValue placeholder="Pilih jenis konten" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Review Menu & Mukbang">Review Menu & Mukbang</SelectItem>
                  <SelectItem value="Behind The Scenes (Cara Penyajian)">
                    Behind The Scenes
                  </SelectItem>
                  <SelectItem value="Promo Menu Makan Siang">Promo Makan Siang</SelectItem>
                  <SelectItem value="Rekomendasi Menu Favorit">Rekomendasi Menu</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Platform */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="platform" className="text-xs font-semibold text-slate-700">
              Platform Target
            </Label>
            <Select
              value={formData.platform}
              onValueChange={(val) => onSelectChange("platform", val)}
            >
              <SelectTrigger
                id="platform"
                className="w-full h-10 px-3 text-xs bg-white border-slate-200 shadow-xs cursor-pointer"
              >
                <SelectValue placeholder="Pilih platform target" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Instagram & TikTok">Instagram & TikTok</SelectItem>
                  <SelectItem value="Instagram Reels">Instagram Reels</SelectItem>
                  <SelectItem value="TikTok">TikTok</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Gaya Video */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="videoStyle" className="text-xs font-semibold text-slate-700">
              Gaya Editing
            </Label>
            <Select
              value={formData.videoStyle}
              onValueChange={(val) => onSelectChange("videoStyle", val)}
            >
              <SelectTrigger
                id="videoStyle"
                className="w-full h-10 px-3 text-xs bg-white border-slate-200 shadow-xs cursor-pointer"
              >
                <SelectValue placeholder="Pilih gaya editing" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Estetik & Cinematic">Estetik & Cinematic</SelectItem>
                  <SelectItem value="Cepat & Energetik">Cepat & Energetik</SelectItem>
                  <SelectItem value="Storytelling & Santai">Storytelling Santai</SelectItem>
                  <SelectItem value="Minimalis & Modern">Minimalis & Elegan</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
