import Image from "next/image";
import PackagingArt from "@/components/art/PackagingArt";
import type { Product } from "@/data/products";

/** Shows the product photo when one is set in the data file, otherwise the studio illustration. */
export default function ProductVisual({ product, alt, className = "", priority }: { product: Product; alt: string; className?: string; priority?: boolean }) {
  if (product.image) {
    return (
      <Image
        src={product.image}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className={`object-cover ${className}`}
        priority={priority}
      />
    );
  }
  return <PackagingArt kind={product.art} title={alt} className={`h-full w-full ${className}`} />;
}
