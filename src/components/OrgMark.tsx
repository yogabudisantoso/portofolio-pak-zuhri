import fs from "node:fs";
import path from "node:path";

const EXT = ["svg", "png", "webp", "jpg", "jpeg"];

export function findLogo(slug: string): string | null {
  for (const e of EXT) {
    const f = `${slug}.${e}`;
    if (fs.existsSync(path.join(process.cwd(), "public", "images", "logos", f))) return `/images/logos/${f}`;
  }
  return null;
}

export default function OrgMark({ name, slug: given }: { name: string; slug?: string }) {
  const slug = given ?? name.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const src = findLogo(slug);
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="orgmark" src={src} alt={`Logo ${name}`} />
  ) : (
    <span className="orgmark mono" aria-hidden="true">{name}</span>
  );
}
