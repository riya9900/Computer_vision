"use client";

import type { SiteSummary } from "@/lib/api";
import BeforeAfter from "./BeforeAfter";

const BEFORE = 2018;
const AFTER = 2023;

/** Panel for watched sites with summary metrics and before/after imagery. */
export default function PlaceholderPanel({
  site,
  onClose,
}: {
  site: SiteSummary;
  onClose: () => void;
}) {
  const h = site.halfDeg;
  const bbox: [number, number, number, number] = [
    site.lng - h,
    site.lat - h,
    site.lng + h,
    site.lat + h,
  ];

  return (
    <aside className="flex h-full flex-col gap-4 overflow-y-auto p-4 md:p-5 [&>*]:shrink-0">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-orange-300 uppercase">
            Change detected · {BEFORE} → {AFTER}
          </p>
          <h2 className="mt-1 text-lg leading-tight font-semibold text-white">
            {site.name}
          </h2>
          <p className="text-sm text-white/60">{site.region}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close site"
          className="rounded-md border border-white/15 px-2 py-1 text-sm text-white/70 hover:bg-white/10"
        >
          ✕
        </button>
      </header>

      <BeforeAfter bbox={bbox} before={BEFORE} after={AFTER} name={site.name} />

      {site.note && (
        <p className="rounded-md bg-white/5 px-3 py-2 text-sm text-white/80">
          <span className="text-white/50">What the photos show: </span>
          {site.note}
        </p>
      )}

      <dl className="grid grid-cols-3 gap-2 text-sm">
        <Stat
          label="Changed"
          value={`${(site.changedHa ?? 0).toLocaleString()} ha`}
        />
        <Stat label="Look-alikes" value={String(site.lookalikes.length)} />
        <Stat
          label="Confidence"
          value={`${((site.confidence ?? 0) * 100).toFixed(0)}%`}
        />
      </dl>

      {site.fromClass && site.toClass && site.fromClass !== site.toClass && (
        <p className="rounded-md bg-white/5 px-3 py-2 text-sm text-white/80">
          <span className="text-white/50">From → to: </span>
          {site.fromClass} →{" "}
          <span className="text-orange-300">{site.toClass}</span>
        </p>
      )}

      <p className="mt-auto text-[11px] leading-relaxed text-white/40">
        Photos: EOX Sentinel-2 cloudless yearly mosaics. Satellite photos show
        large land-cover changes between {BEFORE} and {AFTER}.
      </p>
    </aside>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-white/5 px-3 py-2">
      <dt className="text-[11px] text-white/50">{label}</dt>
      <dd className="font-mono text-white">{value}</dd>
    </div>
  );
}
