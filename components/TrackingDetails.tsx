"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";

type Props = { courier?: string | null; trackingNumber?: string | null; trackingUrl?: string | null };

const isWebUrl = (url?: string | null): url is string => /^https?:\/\//i.test(url || "");

/** Courier, tracking code (with copy) and a link to the courier's tracking page. */
export default function TrackingDetails({ courier, trackingNumber, trackingUrl }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(trackingNumber || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the code stays selectable on screen
    }
  };

  return (
    <div>
      {trackingNumber && (
        <>
          <div className="text-sm text-gray-600">{courier ? `${courier} tracking code` : "Tracking code"}</div>
          <div className="mt-1 flex items-center justify-between gap-3">
            <span className="min-w-0 select-all break-all text-lg font-semibold text-gray-900">{trackingNumber}</span>
            <button type="button" onClick={copy} className="inline-flex min-h-11 flex-none items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-gray-700 hover:bg-gray-100">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </>
      )}
      {isWebUrl(trackingUrl) && (
        <a href={trackingUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-black px-5 text-sm font-semibold text-white hover:bg-gray-800">
          Track on {courier ? `${courier}'s website` : "the courier's website"} <ExternalLink className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}
