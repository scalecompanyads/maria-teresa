import Image from "next/image";
import { images, type ImageKey, type ImageSlotConfig } from "@/content/images";
import { blurPlaceholders } from "@/content/image-blur";

type Props = {
  slot: ImageKey;
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Imagem grande que preenche o contêiner pai (position: relative).
 * Sem `src` configurado, mostra um placeholder com a medida recomendada.
 */
export function ImageSlot({ slot, sizes = "100vw", priority, tone = "light", className }: Props) {
  const cfg: ImageSlotConfig = images[slot];

  if (cfg.src) {
    const blur = blurPlaceholders[cfg.src];
    return (
      <Image
        src={cfg.src}
        alt={cfg.alt}
        fill
        sizes={sizes}
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        placeholder={blur ? "blur" : "empty"}
        blurDataURL={blur}
        className={className}
        style={{ objectFit: "cover", objectPosition: cfg.position ?? "center" }}
      />
    );
  }

  return (
    <div className={`placeholder placeholder--${tone} ${className ?? ""}`} aria-hidden="true">
      <span className="placeholder__label">{cfg.hint}</span>
    </div>
  );
}
