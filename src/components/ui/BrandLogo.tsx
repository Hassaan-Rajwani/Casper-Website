import { cn } from "@/lib/utils";
import { BRAND_LOGO } from "@/lib/site";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  alt?: string;
  priority?: boolean;
};

export function BrandLogo({
  className,
  imageClassName,
  alt = BRAND_LOGO.alt,
  priority = false,
}: BrandLogoProps) {
  return (
    <div className={cn("inline-flex shrink-0", className)}>
      <img
        src={BRAND_LOGO.src}
        alt={alt}
        width={BRAND_LOGO.width}
        height={BRAND_LOGO.height}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-12 w-auto object-contain", imageClassName)}
      />
    </div>
  );
}
