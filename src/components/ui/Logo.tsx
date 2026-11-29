import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";

/**
 * Renders the OFFICIAL Sanctum Cyber logo from /public (configured via NEXT_PUBLIC_LOGO_PATH).
 * Until the file is supplied, a plain-type wordmark stands in. It is not a new logo design.
 */
export function Logo({ className = "", withTagline = false }: { className?: string; withTagline?: boolean }) {
  const { logo, logoWidth, logoHeight } = siteConfig.brand;
  return (
    <Link href="/" aria-label="Sanctum Cyber home" className={`inline-flex items-center ${className}`}>
      {logo ? (
        <Image src={logo} alt="Sanctum Cyber" width={logoWidth} height={logoHeight} priority className="h-10 w-auto" />
      ) : (
        <span className="flex flex-col leading-none">
          <span className="whitespace-nowrap font-display text-lg font-bold tracking-[0.18em] text-metallic sm:text-xl">
            SANCTUM <span className="text-cyan">CYBER</span>
          </span>
          {withTagline && (
            <span className="mt-1 font-mono text-[0.6rem] tracking-[0.35em] text-silver-dim">{siteConfig.tagline}</span>
          )}
        </span>
      )}
    </Link>
  );
}
