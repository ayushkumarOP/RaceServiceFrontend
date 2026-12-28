import { useState } from "react";

export default function Avatar({ src, name, className = "" }: { src?: string | null; name: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const initial = name.trim().slice(0, 1).toUpperCase() || "?";
  if (!src || failed) return <span aria-label={`${name}'s avatar`} className={`flex items-center justify-center rounded-full bg-white/10 font-bold ${className}`}>{initial}</span>;
  return <img src={src} alt={`${name}'s avatar`} onError={() => setFailed(true)} className={`rounded-full object-cover ${className}`} />;
}
