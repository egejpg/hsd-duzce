"use client";

import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import { slugify } from "@/lib/utils";

/** Supabase Storage'a görsel yükler, URL'yi gizli input ile forma ekler. */
export function ImageUpload({
  name,
  label,
  defaultValue,
  folder,
  aspect = "aspect-[16/9]",
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  folder: string;
  aspect?: string;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function onFile(file: File) {
    if (file.size > 5 * 1024 * 1024) return setError("Dosya 5 MB'tan küçük olmalı.");
    setUploading(true);
    setError(null);
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
    const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "gorsel";
    const path = `${folder}/${Date.now()}-${base}.${ext}`;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { upsert: false });
    setUploading(false);
    if (error) return setError(`Yükleme başarısız: ${error.message}`);
    setUrl(supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl);
  }

  return (
    <div>
      <span className="label">{label}</span>
      <input type="hidden" name={name} value={url} />
      <div className={`relative ${aspect} w-full overflow-hidden rounded-2xl border-2 border-dashed border-line bg-surface`}>
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" className="h-full w-full object-cover" />
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center gap-2 text-sm text-muted hover:text-brand"
          >
            {uploading ? <Loader2 className="h-6 w-6 animate-spin" /> : <ImagePlus className="h-6 w-6" />}
            {uploading ? "Yükleniyor…" : "Görsel seç (en fazla 5 MB)"}
          </button>
        )}
        {url && (
          <div className="absolute right-2 top-2 flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-lg bg-card/90 px-2.5 py-1.5 text-xs font-semibold text-ink shadow"
            >
              Değiştir
            </button>
            <button
              type="button"
              onClick={() => setUrl("")}
              className="grid h-7 w-7 place-items-center rounded-lg bg-card/90 text-brand shadow"
              aria-label="Görseli kaldır"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
      {error && <p className="mt-1.5 text-xs text-brand">{error}</p>}
    </div>
  );
}
