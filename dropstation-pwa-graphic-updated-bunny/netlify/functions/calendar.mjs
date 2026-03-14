const ICS_URL =
  "https://calendar.google.com/calendar/ical/d746cf0447a57b6efe32a6b7346ac806e6acaed980b92575f3b52c8c5772e1a5%40group.calendar.google.com/private-0240bb85980093da2f1a45698fdfce87/basic.ics";

export default async (request) => {
  try {
    const res = await fetch(ICS_URL);
    if (!res.ok) {
      return new Response(JSON.stringify({ error: "Failed to fetch calendar" }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }
    const icsText = await res.text();
    const events = parseICS(icsText);
    return new Response(JSON.stringify(events), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};

function parseICS(text) {
  const events = [];
  const blocks = text.split("BEGIN:VEVENT");
  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i].split("END:VEVENT")[0];
    const ev = {};
    ev.summary = getField(block, "SUMMARY");
    ev.location = getField(block, "LOCATION");
    ev.description = getField(block, "DESCRIPTION");
    ev.dtstart = parseICSDate(getField(block, "DTSTART"));
    ev.dtend = parseICSDate(getField(block, "DTEND"));
    ev.uid = getField(block, "UID");
    if (ev.summary && ev.dtstart) {
      events.push(ev);
    }
  }
  events.sort((a, b) => new Date(a.dtstart) - new Date(b.dtstart));
  return events;
}

function getField(block, name) {
  // Handle fields with parameters like DTSTART;VALUE=DATE:20260321
  const regex = new RegExp("(?:^|\\n)" + name + "(?:[;:][^\\n]*?)?:([^\\n]*)", "i");
  // More precise: match NAME followed by optional ;params then :value
  const lines = block.split(/\r?\n/);
  for (const line of lines) {
    // Unfold: ICS can have continuation lines starting with space/tab
    const trimmed = line.replace(/^\s+/, "");
    if (trimmed.toUpperCase().startsWith(name.toUpperCase() + ":") ||
        trimmed.toUpperCase().startsWith(name.toUpperCase() + ";")) {
      const colonIdx = trimmed.indexOf(":");
      if (colonIdx !== -1) {
        return trimmed.substring(colonIdx + 1).trim().replace(/\\n/g, "\n").replace(/\\,/g, ",");
      }
    }
  }
  return "";
}

function parseICSDate(val) {
  if (!val) return null;
  // Format: 20260321T220000Z or 20260321T220000 or 20260321
  const cleaned = val.replace(/[^0-9TZ]/g, "");
  if (cleaned.length >= 8) {
    const y = cleaned.substring(0, 4);
    const m = cleaned.substring(4, 6);
    const d = cleaned.substring(6, 8);
    if (cleaned.length >= 15) {
      const h = cleaned.substring(9, 11);
      const mi = cleaned.substring(11, 13);
      const s = cleaned.substring(13, 15);
      const isUTC = val.endsWith("Z");
      return `${y}-${m}-${d}T${h}:${mi}:${s}${isUTC ? "Z" : ""}`;
    }
    return `${y}-${m}-${d}`;
  }
  return null;
}

export const config = {
  path: "/.netlify/functions/calendar",
};
