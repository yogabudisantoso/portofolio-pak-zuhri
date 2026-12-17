import type { Item } from "@/data/cv";
import { docInfo, itemLogos } from "@/data/extras";
import OrgMark, { findLogo } from "./OrgMark";

export default function ItemList({ items, org }: { items: Item[]; org?: boolean }) {
  return (
    <ol className={`list ${org ? "org" : ""}`}>
      {items.map((it, i) => (
        <li key={i}>
          {org && <OrgMark name={it.title} slug={itemLogos[it.title]} />}
          <div className="main">
            <div className="t">{it.title}</div>
            {it.meta && <div className="m">{it.meta}</div>}
          </div>
          {it.links.length > 0 && (
            <ul className="docs">
              {it.links.map((u, k) => {
                const d = docInfo(u);
                const logo = !org && d.logo ? findLogo(d.logo) : null;
                return (
                  <li key={u + k}>
                    {logo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="doclogo" src={logo} alt="" />
                    )}
                    {d.broken ? (
                      <span className="broken">Dokumen tidak dapat dibuka (file tidak ditemukan di Google Drive)</span>
                    ) : (
                      <a href={u} target="_blank" rel="noopener noreferrer">{d.label}</a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
