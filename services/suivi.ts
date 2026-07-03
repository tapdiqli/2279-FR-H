"use client";

import { useEffect, useState } from "react";

const CLE_SSID = "tcg_ssid";
const CLE_CAMPAIGN = "tcg_campaign";
const CLE_GAD_CID = "tcg_gad_cid";
const CLE_GAD_SRC = "tcg_gad_src";
const CLE_GCLID = "tcg_gclid";

export interface Suivi {
  ssid: string;
  utmCampaign: string;
  gclid: string;
  gadCampaignId: string;
  gadSource: string;
}

function fromSession(key: string): string {
  try { return sessionStorage.getItem(key) ?? ""; } catch { return ""; }
}

function toSession(key: string, value: string) {
  if (!value) return;
  try { sessionStorage.setItem(key, value); } catch {}
}

/**
 * Generates our own opaque session ID.
 *
 * Format: 4-char site prefix + 10-char base36 timestamp + 12-char random
 * = 26 chars total, all lowercase alphanumeric.
 * Completely distinct from any third-party format.
 *
 * Example: "tcgf0q3kxr2mn8vd4phz19"
 */
function genSsid(): string {
  const PREFIX = "tcg";
  const ts = Date.now().toString(36).padStart(10, "0"); // 10 base36 chars
  const rand = Math.random().toString(36).slice(2, 15).padEnd(13, "0"); // 13 chars
  return (PREFIX + ts + rand).slice(0, 26);
}

/**
 * Returns or creates a persistent session ID for this browser session.
 * Once created it stays the same for all clicks within the session.
 */
function getOrCreateSsid(): string {
  const stored = fromSession(CLE_SSID);
  if (stored) return stored;
  const fresh = genSsid();
  toSession(CLE_SSID, fresh);
  return fresh;
}

/**
 * Reads all performance-marketing parameters from the landing URL and
 * persists them in sessionStorage for the duration of the session.
 *
 * ssid     – our own opaque session ID (generated once per session; never
 *             derived from gclid, so it is always clearly ours)
 * gclid    – Google Click ID (filled in by Google ValueTrack on ad clicks;
 *             empty on organic/direct traffic — that is expected and correct)
 * utm_campaign / gad_campaignid / gad_source – forwarded as-is
 */
export function useSuivi(): Suivi {
  const [suivi, setSuivi] = useState<Suivi>({
    ssid: "",
    utmCampaign: "",
    gclid: "",
    gadCampaignId: "",
    gadSource: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const p = new URLSearchParams(window.location.search);

    // gclid, campaign, and GAd params come from the ad platform — capture them
    const gclid = p.get("gclid") ?? "";
    const utmCampaign = p.get("utm_campaign") ?? "";
    const gadCampaignId = p.get("gad_campaignid") ?? "";
    const gadSource = p.get("gad_source") ?? "";

    // If Google sent a new gclid, store it (overwrites stale one)
    if (gclid) toSession(CLE_GCLID, gclid);
    toSession(CLE_CAMPAIGN, utmCampaign);
    toSession(CLE_GAD_CID, gadCampaignId);
    toSession(CLE_GAD_SRC, gadSource);

    // ssid is always our own generated ID — never the raw gclid
    const ssid = getOrCreateSsid();

    setSuivi({
      ssid,
      gclid: gclid || fromSession(CLE_GCLID),
      utmCampaign: utmCampaign || fromSession(CLE_CAMPAIGN),
      gadCampaignId: gadCampaignId || fromSession(CLE_GAD_CID),
      gadSource: gadSource || fromSession(CLE_GAD_SRC),
    });
  }, []);

  return suivi;
}
