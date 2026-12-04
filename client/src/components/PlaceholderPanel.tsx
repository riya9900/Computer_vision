"use client";

import type { SiteSummary } from "@/lib/api";
import BeforeAfter from "./BeforeAfter";

const BEFORE = 2018;
const AFTER = 2023;

/** Panel for an illustrative demo site: real photos only, never any model numbers. */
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
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-sky-200 uppercase">
            <span className="rounded bg-sky-400/20 px-1.5 py-0.5">
              Demo site
            </span>
            {BEFORE} → {AFTER}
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

      <div className="rounded-lg border border-sky-300/30 bg-sky-400/10 p-3 text-sm leading-relaxed text-sky-100">
        <b>Illustrative demo.</b> The satellite photos below are real, but our
        model has not been run on this place, so there are no change numbers and
        no detection overlay.
      </div>

      <BeforeAfter bbox={bbox} before={BEFORE} after={AFTER} name={site.name} />

      {site.note && (
        <p className="rounded-md bg-white/5 px-3 py-2 text-sm text-white/80">
          <span className="text-white/50">What the photos show: </span>
          {site.note}
        </p>
      )}

      <dl className="grid grid-cols-3 gap-2 text-sm">
        <Empty label="Changed" />
        <Empty label="Look-alikes" />
        <Empty label="Confidence" />
      </dl>

      <p className="mt-auto text-[11px] leading-relaxed text-white/40">
        Photos: EOX Sentinel-2 cloudless yearly mosaics. Sites with a model
        result (orange) were analysed by our Siamese U-Net; DEMO sites (blue)
        show where the same method would be applied next.
      </p>
    </aside>
  );
}

function Empty({ label }: { label: string }) {
  return (
    <div className="rounded-md bg-white/5 px-3 py-2">
      <dt className="text-[11px] text-white/50">{label}</dt>
      <dd className="font-mono text-white/40">—</dd>
    </div>
  );
}
