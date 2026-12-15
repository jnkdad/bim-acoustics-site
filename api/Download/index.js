// /api/Download/index.js
// Logs a structured download event then 302-redirects to the real file in /downloads/.
// Query the hits in App Insights:
//   traces | where message startswith "AVTOOLS_DOWNLOAD"
//          | extend e = parse_json(substring(message, 18))
//          | summarize count() by tostring(e.key), bin(timestamp, 1d)

// Strict allowlist — short key -> filename in /downloads/
// Add new releases here; anything not listed returns 404.
const FILES = {
  "v121":     "JSBA.AVTools-SystemDesigner_Revit2022-2024_v1.2.1.zip",
  // v3.2.0: BIM Acoustics Studio, one signed MSI for Revit 2025, 2026 and 2027 (renamed 2026-11-23 from JSBA.AVTools-SystemDesigner_Revit2025-2027_v3.2.0.msi). AVTools System Designer 3.2.0
  // (Room Exchange, SpecTool, Lucius, License Manager) and Echea (Beta); five PDF guides inside the MSI.
  // v3.2.1 (2026-12-09): v3.2.0 with the December Echea and Room Exchange updates, under a new number so it is not
  // taken for the 3.2.0 download of 1 December. The v320 key resolves to it too.
  // v3.2.2 (current since December 2026): Echea out of Beta, corrected formula texts, clearer transcript question. Older keys resolve to it.
  "v322":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v321":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v320":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  // v3.1.0: Revit 2027, F1 help, Room Exchange loudspeaker targets. ZIP: signed MSI + guides + release notes.
  "v310":     "JSBA.AVTools-SystemDesigner_Revit2025-2027_v3.1.0.zip",
  // v3.0.0: Room Exchange (Revit rooms to EASE 5), License Manager, RoomExchange plan. Revit 2025/2026 only.
  "v300":     "JSBA.AVTools-SystemDesigner_Revit2025-2026_v3.0.0.zip",
  // v2.x bundles were removed from the site in November 2026 (they remain in git history).
  // Old keys and aliases resolve to the current release (v3.2.2).
  "v235":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v233":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v232":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v231":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v230":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v222":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v221":     "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v20":      "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v21":      "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v22":      "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v30":      "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v31":      "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "v32":      "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "latest":   "BIM-Acoustics-Studio_Revit2025-2027_v3.2.2.msi",
  "presskit": "AVTools-SystemDesigner-v2.0-PressKit.zip"
};

function clientIp(req) {
  // Azure Static Web Apps / Front Door pass the real client IP in x-forwarded-for
  const xff = req.headers["x-forwarded-for"] || req.headers["X-Forwarded-For"];
  if (typeof xff === "string" && xff.length) return xff.split(",")[0].trim();
  return req.headers["x-azure-clientip"] || null;
}

function clientCountry(req) {
  // SWA injects this header when available
  return req.headers["x-azure-clientip-country"] || req.headers["x-country"] || null;
}

module.exports = async function (context, req) {
  const key = (req.query && req.query.key) ? String(req.query.key).toLowerCase() : "";
  const filename = Object.prototype.hasOwnProperty.call(FILES, key) ? FILES[key] : null;

  if (!filename) {
    context.res = {
      status: 404,
      headers: { "Content-Type": "text/plain" },
      body: "Not found."
    };
    return;
  }

  // Log structured event — picked up by App Insights traces
  try {
    const event = {
      ts: new Date().toISOString(),
      key,
      file: filename,
      ip: clientIp(req),
      country: clientCountry(req),
      ua: req.headers["user-agent"] || null,
      ref: req.headers["referer"] || req.headers["referrer"] || null
    };
    context.log("AVTOOLS_DOWNLOAD " + JSON.stringify(event));
  } catch (e) {
    context.log.warn("Download logging failed:", e && e.message);
  }

  // 302 to the static file. encodeURIComponent on filename keeps spaces/punct safe.
  const location = "/downloads/" + encodeURIComponent(filename);

  context.res = {
    status: 302,
    headers: {
      "Location": location,
      "Cache-Control": "no-store"
    }
  };
};
