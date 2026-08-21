"use client";

import { useCallback, useRef, useState } from "react";

export function ImageField({
  name,
  label,
  defaultValue = "",
}: {
  name: string;
  label: string;
  defaultValue?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  const upload = useCallback(async (file: File) => {
    setError("");
    setBusy(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      let data: { url?: string; error?: string } = {};
      try {
        data = (await res.json()) as { url?: string; error?: string };
      } catch {
        setError(res.ok ? "Réponse invalide du serveur." : `Erreur serveur (${res.status}).`);
        return;
      }
      if (!res.ok || !data.url) {
        setError(data.error || `Échec de l’envoi (${res.status}).`);
        return;
      }
      setUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible d’envoyer l’image.");
    } finally {
      setBusy(false);
    }
  }, []);

  return (
    <div className="field md:col-span-2">
      <label>{label}</label>
      <input type="hidden" name={name} value={url} />
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          const file = e.dataTransfer.files[0];
          if (file) void upload(file);
        }}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer border border-dashed p-6 text-center transition ${
          over ? "border-gold bg-ink-3" : "border-[var(--line)] bg-ink-2"
        }`}
      >
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" className="mx-auto mb-4 max-h-48 object-contain" />
        ) : null}
        <p className="text-sm text-ivory/80">
          {busy ? "Envoi en cours…" : "Glissez une image ici, ou cliquez pour parcourir"}
        </p>
        <p className="mt-1 text-xs text-mist">JPG, PNG, WebP, GIF · 8 Mo max.</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void upload(file);
          e.target.value = "";
        }}
      />
      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      <p className="text-[0.68rem] tracking-[0.18em] uppercase text-gold">ou URL</p>
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://…"
      />
    </div>
  );
}
