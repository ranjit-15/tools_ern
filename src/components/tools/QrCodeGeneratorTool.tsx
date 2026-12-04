"use client";

import React, { useEffect, useState, useCallback } from "react";
import QRCode from "qrcode";
import { Download, QrCode, Wifi, Link2, FileText } from "lucide-react";
import { triggerBlobDownload } from "@/lib/file-utils";

type QrMode = "url" | "text" | "wifi";

export function QrCodeGeneratorTool() {
  const [mode, setMode] = useState<QrMode>("url");
  const [textValue, setTextValue] = useState("https://toolsern.vercel.app");
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiEncryption, setWifiEncryption] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [fgColor, setFgColor] = useState("#0f172a");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState(300);
  const [pngDataUrl, setPngDataUrl] = useState<string>("");
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  const getPayload = useCallback(() => {
    if (mode === "wifi") {
      return `WIFI:T:${wifiEncryption};S:${wifiSsid};P:${wifiPassword};;`;
    }
    return textValue.trim() || "https://toolsern.vercel.app";
  }, [mode, textValue, wifiEncryption, wifiSsid, wifiPassword]);

  const generateQr = useCallback(async () => {
    const payload = getPayload();
    try {
      const [dataUrl, svg] = await Promise.all([
        QRCode.toDataURL(payload, {
          width: size,
          margin: 2,
          color: { dark: fgColor, light: bgColor },
        }),
        QRCode.toString(payload, {
          type: "svg",
          width: size,
          margin: 2,
          color: { dark: fgColor, light: bgColor },
        }),
      ]);
      setPngDataUrl(dataUrl);
      setSvgMarkup(svg);
    } catch {
      // Ignore transient empty inputs
    }
  }, [getPayload, size, fgColor, bgColor]);

  useEffect(() => {
    generateQr();
  }, [generateQr]);

  const downloadPng = async () => {
    if (!pngDataUrl) return;
    const res = await fetch(pngDataUrl);
    const blob = await res.blob();
    triggerBlobDownload(blob, `qrcode-${size}px.png`);
  };

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    triggerBlobDownload(blob, "qrcode.svg");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-6 items-start">
      <div className="space-y-5">
        {/* Mode Tabs */}
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { id: "url", label: "URL / Link", icon: Link2 },
              { id: "text", label: "Plain Text", icon: FileText },
              { id: "wifi", label: "Wi-Fi Network", icon: Wifi },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  mode === tab.id
                    ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Inputs */}
        {mode === "wifi" ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Network Name (SSID)
              </label>
              <input
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                placeholder="MyHomeWiFi"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Password
              </label>
              <input
                type="text"
                value={wifiPassword}
                onChange={(e) => setWifiPassword(e.target.value)}
                placeholder="Secret123"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Encryption
              </label>
              <select
                value={wifiEncryption}
                onChange={(e) =>
                  setWifiEncryption(e.target.value as "WPA" | "WEP" | "nopass")
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-sm"
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None (Open)</option>
              </select>
            </div>
          </div>
        ) : (
          <div>
            <label
              htmlFor="qr-text-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5"
            >
              {mode === "url" ? "Website URL" : "Text Content"}
            </label>
            <textarea
              id="qr-text-input"
              rows={3}
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              placeholder={
                mode === "url"
                  ? "https://toolsern.vercel.app"
                  : "Enter any text, phone number, or message..."
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        )}

        {/* Style & Size Options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              Foreground Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="h-9 w-12 rounded cursor-pointer border border-slate-300 dark:border-slate-700"
              />
              <span className="text-xs font-mono text-slate-500">{fgColor}</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              Background Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-9 w-12 rounded cursor-pointer border border-slate-300 dark:border-slate-700"
              />
              <span className="text-xs font-mono text-slate-500">{bgColor}</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="qr-size"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5"
            >
              Export Size
            </label>
            <select
              id="qr-size"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            >
              <option value={200}>200 &times; 200 px</option>
              <option value={300}>300 &times; 300 px</option>
              <option value={512}>512 &times; 512 px</option>
              <option value={1024}>1024 &times; 1024 px</option>
            </select>
          </div>
        </div>

        {/* Two-Step Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={generateQr}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
          >
            <QrCode className="h-4 w-4" />
            Generate QR Code
          </button>

          <button
            type="button"
            onClick={downloadPng}
            disabled={!pngDataUrl}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download PNG
          </button>

          <button
            type="button"
            onClick={downloadSvg}
            disabled={!svgMarkup}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download SVG
          </button>
        </div>
      </div>

      {/* Live Preview */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6 flex flex-col items-center justify-center text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          Live QR Preview
        </span>
        {pngDataUrl ? (
          <img
            src={pngDataUrl}
            alt="Generated QR Code"
            className="h-52 w-52 rounded-xl border border-slate-200 dark:border-slate-800 bg-white p-2 shadow-sm object-contain"
          />
        ) : (
          <div className="h-52 w-52 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-400">
            Enter content to preview
          </div>
        )}
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          High-contrast scannable {size} &times; {size} px
        </p>
      </div>
    </div>
  );
}
