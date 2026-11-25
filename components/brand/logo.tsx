import Image from "next/image";
import { site } from "@/lib/site-config";
export function Logo() {
  return (
    <a className="brand brand-studios" href="/#home" aria-label="EDIFX Studios home">
      <span className="brand-studios-crop">
        <Image className="wordmark-black" src={site.logo} alt="EDIFX Studios" width={3682} height={900} unoptimized />
        <Image className="wordmark-white" src={site.logoWhite} alt="" aria-hidden="true" width={3682} height={900} unoptimized />
      </span>
    </a>
  );
}
export function BrandSymbol() {
  return <span className="brand-symbol"><Image src="/brand/identity-board.png" alt="" width={1536} height={1024} sizes="1536px" /></span>;
}
