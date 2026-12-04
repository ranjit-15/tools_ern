import React from "react";

export type AdFormat =
  | "top-banner"
  | "mobile-banner"
  | "wide-banner"
  | "action-native"
  | "sidebar-box"
  | "sidebar-medium"
  | "sidebar-tall"
  | "smartlink";

interface AdSlotProps {
  id: string;
  format: AdFormat;
  className?: string;
}

const SMARTLINK_URL = "https://araplhn.org/4/8854b0582868ecaf9d49ecd1722c2c7f";

const FORMAT_STYLES: Record<AdFormat, { container: string; label: string; dimensions: string }> = {
  "top-banner": {
    container: "w-full max-w-[728px] mx-auto min-h-[90px] flex items-center justify-center",
    label: "Banner",
    dimensions: "728x90",
  },
  "mobile-banner": {
    container: "w-full max-w-[320px] mx-auto min-h-[50px] flex items-center justify-center",
    label: "Banner",
    dimensions: "320x50",
  },
  "wide-banner": {
    container: "w-full max-w-[468px] mx-auto min-h-[60px] flex items-center justify-center",
    label: "Banner",
    dimensions: "468x60",
  },
  "action-native": {
    container: "w-full min-h-[120px] flex items-center justify-center",
    label: "Native Banner",
    dimensions: "Responsive 4:1",
  },
  "sidebar-box": {
    container: "w-full max-w-[300px] mx-auto min-h-[250px] flex items-center justify-center",
    label: "Banner",
    dimensions: "300x250",
  },
  "sidebar-medium": {
    container: "w-full max-w-[160px] mx-auto min-h-[300px] flex items-center justify-center",
    label: "Banner",
    dimensions: "160x300",
  },
  "sidebar-tall": {
    container: "w-full max-w-[160px] mx-auto min-h-[600px] flex items-center justify-center",
    label: "Banner",
    dimensions: "160x600",
  },
  smartlink: {
    container: "w-full min-h-[72px] flex items-center justify-center",
    label: "Smartlink",
    dimensions: "Sponsored link",
  },
};

const BANNER_ZONES: Partial<Record<AdFormat, { key: string; height: number; width: number }>> = {
  "top-banner": { key: "a1f0f753a0d210cde4bba16d3a77d509", height: 90, width: 728 },
  "mobile-banner": { key: "31b76916359294d4ebae90c8f8bc8de7", height: 50, width: 320 },
  "wide-banner": { key: "e579afc541ff15a92ef3da1f607c9a2a", height: 60, width: 468 },
  "sidebar-box": { key: "006361fc25de8e30fce8b8e4a0a9679c", height: 250, width: 300 },
  "sidebar-medium": { key: "1a69f23ca624172f86c2c01eda7a374e", height: 300, width: 160 },
  "sidebar-tall": { key: "378450d47b91b2d2e4ad6b6404ccd344", height: 600, width: 160 },
};

function BannerCode({ format }: { format: AdFormat }) {
  const zone = BANNER_ZONES[format];
  if (!zone) return null;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `atOptions = { 'key': '${zone.key}', 'format': 'iframe', 'height': ${zone.height}, 'width': ${zone.width}, 'params': {} };`,
        }}
      />
      <script
        data-cfasync="false"
        src={`https://bauval.org/22/${zone.key}`}
      />
    </>
  );
}

export function AdSlot({ id, format, className = "" }: AdSlotProps) {
  const spec = FORMAT_STYLES[format];

  return (
    <aside
      id={`ad-slot-${id}`}
      data-ad-format={format}
      aria-label="Advertisement"
      className={`rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-900/50 text-center overflow-hidden ${spec.container} ${className}`}
    >
      {format === "action-native" ? (
        <>
          <script
            async
            fetchPriority="high"
            data-cfasync="false"
            src="https://bauval.org/21/ea4c678b028cb3e34454ebc690319195"
          />
          <div id="container-ea4c678b028cb3e34454ebc690319195" />
        </>
      ) : format === "smartlink" ? (
        <a
          href={SMARTLINK_URL}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="px-4 py-3 text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:underline"
        >
          Sponsored offer <span className="ml-1 text-[10px] font-normal text-slate-500">Advertisement</span>
        </a>
      ) : (
        <BannerCode format={format} />
      )}
    </aside>
  );
}
