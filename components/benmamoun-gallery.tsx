"use client"

import Image from "next/image"
import { useState } from "react"

const views = [
  { file: "site", name: "Maquette du site sur ordinateur et mobile", product: "" },
  { file: "gourmette", name: "Gourmette sur écrin noir", product: "Gourmette en Argent 925 sertie de pierres naturelles" },
  { file: "parure", name: "Parure sur écrin vert", product: "Parure Chaîne & Gourmette en Argent 925 – Pierres Naturelles" },
  { file: "perles", name: "Détail de la chaîne sur satin", product: "Parure Gourmette & Chaîne en Argent 925 – Perles Naturelles Blanches" },
  { file: "chaine", name: "Perles blanches sur écrin noir", product: "Parure Gourmette & Chaîne en Argent 925 – Perles Naturelles Blanches" },
]

export default function BenmamounGallery() {
  const [index, setIndex] = useState(0)
  const view = views[index]
  return (
    <div className="bm-show" lang="fr">
      <style>{`
        .bm-show{margin:18px 0 22px;min-width:0;max-width:100%;color:#eee}
        .bm-stage{position:relative;aspect-ratio:1440/910;margin:0;overflow:hidden;border-radius:12px;background:#121211}
        .bm-stage img,.bm-thumb img{width:100%;height:100%;object-fit:cover;display:block}
        .bm-stage img[data-view="parure"]{object-fit:contain;background:#142820}
        .bm-stage img[data-view="chaine"]{object-position:50% 55%}
        .bm-select{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(5px,1vw,12px);margin-top:12px}
        .bm-thumb{width:100%;border:2px solid transparent;border-radius:9px;background:none;cursor:pointer;padding:2px;min-width:0;min-height:44px;aspect-ratio:1.6;overflow:hidden;opacity:.72}
        .bm-thumb img{border-radius:5px}
        .bm-thumb[aria-pressed=true]{border-color:#fc5b49;opacity:1}
        .bm-thumb:hover,.bm-thumb:focus-visible{opacity:1}
        .bm-show :focus-visible{outline:2px solid #fff;outline-offset:2px}
        .bm-caption{display:flex;justify-content:space-between;gap:10px;margin-top:11px;font-size:13px;line-height:1.4;color:#c7c7c7}
        .bm-caption span:last-child{white-space:nowrap;font-variant-numeric:tabular-nums}
        .bm-demo{border:1px solid #284939;border-radius:10px;background:#0d1914;margin:14px 0 0}
        .bm-demo summary{display:list-item;cursor:pointer;padding:13px 16px;font-size:14px;color:#99e0bb;font-weight:600}
        .bm-demo blockquote{background:#18392b;border-radius:12px 12px 0 12px;color:#f4f5ee;font-size:15px;line-height:1.52;margin:0 16px 10px;padding:14px}
        .bm-demo small{display:block;margin:0 16px 14px;font-size:12px;color:#c4cfc9}
        @media(max-width:520px){.bm-thumb{aspect-ratio:1}.bm-caption{font-size:12px}.bm-stage{border-radius:8px}}
      `}</style>
      <figure className="bm-stage">
        <Image data-view={view.file} src={`/benmamoun/${view.file}.webp`} alt={view.name} fill unoptimized />
      </figure>
      <div className="bm-select" role="group" aria-label="Choisir un visuel">
        {views.map((item, i) => (
          <button type="button" className="bm-thumb" key={item.file} aria-pressed={i === index}
            aria-label={item.name} onClick={() => setIndex(i)}>
            <Image src={`/benmamoun/${item.file}.webp`} alt="" width={160} height={100} unoptimized />
          </button>
        ))}
      </div>
      <div className="bm-caption" aria-live="polite"><span>{view.name}</span><span>{index + 1} / {views.length}</span></div>
      {view.product && (
        <details className="bm-demo">
          <summary>Aperçu du message WhatsApp</summary>
          <blockquote>Bonjour, je suis intéressé(e) par {view.product}. Je souhaite avoir plus d’informations.</blockquote>
          <small>Démonstration du message prérempli. Aucun envoi.</small>
        </details>
      )}
    </div>
  )
}
