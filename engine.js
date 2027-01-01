const DEPARTMENTS = [
  { id: "dakar", name: "Dakar", region: "Dakar", lat: 14.693, lon: -17.447 },
  { id: "guediawaye", name: "Guédiawaye", region: "Dakar", lat: 14.769, lon: -17.391 },
  { id: "keur-massar", name: "Keur Massar", region: "Dakar", lat: 14.779, lon: -17.314 },
  { id: "pikine", name: "Pikine", region: "Dakar", lat: 14.755, lon: -17.390 },
  { id: "rufisque", name: "Rufisque", region: "Dakar", lat: 14.716, lon: -17.273 },
  { id: "bambey", name: "Bambey", region: "Diourbel", lat: 14.697, lon: -16.447 },
  { id: "diourbel", name: "Diourbel", region: "Diourbel", lat: 14.655, lon: -16.231 },
  { id: "mbacke", name: "Mbacké", region: "Diourbel", lat: 14.790, lon: -15.908 },
  { id: "fatick", name: "Fatick", region: "Fatick", lat: 14.339, lon: -16.411 },
  { id: "foundiougne", name: "Foundiougne", region: "Fatick", lat: 14.133, lon: -16.467 },
  { id: "gossas", name: "Gossas", region: "Fatick", lat: 14.491, lon: -16.067 },
  { id: "birkelane", name: "Birkelane", region: "Kaffrine", lat: 14.133, lon: -15.750 },
  { id: "kaffrine", name: "Kaffrine", region: "Kaffrine", lat: 14.106, lon: -15.551 },
  { id: "koungheul", name: "Koungheul", region: "Kaffrine", lat: 13.983, lon: -14.800 },
  { id: "malem-hodar", name: "Malem-Hodar", region: "Kaffrine", lat: 14.083, lon: -15.300 },
  { id: "guinguineo", name: "Guinguinéo", region: "Kaolack", lat: 14.267, lon: -15.950 },
  { id: "kaolack", name: "Kaolack", region: "Kaolack", lat: 14.152, lon: -16.073 },
  { id: "nioro-du-rip", name: "Nioro du Rip", region: "Kaolack", lat: 13.750, lon: -15.800 },
  { id: "kedougou", name: "Kédougou", region: "Kédougou", lat: 12.556, lon: -12.181 },
  { id: "salemata", name: "Salémata", region: "Kédougou", lat: 12.633, lon: -12.817 },
  { id: "saraya", name: "Saraya", region: "Kédougou", lat: 12.833, lon: -11.750 },
  { id: "kolda", name: "Kolda", region: "Kolda", lat: 12.883, lon: -14.950 },
  { id: "medina-yoro-foulah", name: "Médina Yoro Foulah", region: "Kolda", lat: 13.283, lon: -14.717 },
  { id: "velingara", name: "Vélingara", region: "Kolda", lat: 13.150, lon: -14.117 },
  { id: "kebemer", name: "Kébémer", region: "Louga", lat: 15.367, lon: -16.450 },
  { id: "linguere", name: "Linguère", region: "Louga", lat: 15.395, lon: -15.119 },
  { id: "louga", name: "Louga", region: "Louga", lat: 15.618, lon: -16.224 },
  { id: "kanel", name: "Kanel", region: "Matam", lat: 15.492, lon: -13.176 },
  { id: "matam", name: "Matam", region: "Matam", lat: 15.656, lon: -13.255 },
  { id: "ranerou-ferlo", name: "Ranérou-Ferlo", region: "Matam", lat: 15.300, lon: -13.967 },
  { id: "dagana", name: "Dagana", region: "Saint-Louis", lat: 16.517, lon: -15.500 },
  { id: "podor", name: "Podor", region: "Saint-Louis", lat: 16.652, lon: -14.959 },
  { id: "saint-louis", name: "Saint-Louis", region: "Saint-Louis", lat: 16.018, lon: -16.490 },
  { id: "bounkiling", name: "Bounkiling", region: "Sédhiou", lat: 13.033, lon: -15.700 },
  { id: "goudomp", name: "Goudomp", region: "Sédhiou", lat: 12.578, lon: -15.872 },
  { id: "sedhiou", name: "Sédhiou", region: "Sédhiou", lat: 12.708, lon: -15.557 },
  { id: "bakel", name: "Bakel", region: "Tambacounda", lat: 14.905, lon: -12.457 },
  { id: "goudiry", name: "Goudiry", region: "Tambacounda", lat: 14.183, lon: -12.717 },
  { id: "koumpentoum", name: "Koumpentoum", region: "Tambacounda", lat: 13.983, lon: -14.567 },
  { id: "tambacounda", name: "Tambacounda", region: "Tambacounda", lat: 13.770, lon: -13.667 },
  { id: "mbour", name: "Mbour", region: "Thiès", lat: 14.416, lon: -16.964 },
  { id: "thies", name: "Thiès", region: "Thiès", lat: 14.791, lon: -16.926 },
  { id: "tivaouane", name: "Tivaouane", region: "Thiès", lat: 14.950, lon: -16.817 },
  { id: "bignona", name: "Bignona", region: "Ziguinchor", lat: 12.810, lon: -16.226 },
  { id: "oussouye", name: "Oussouye", region: "Ziguinchor", lat: 12.485, lon: -16.547 },
  { id: "ziguinchor", name: "Ziguinchor", region: "Ziguinchor", lat: 12.568, lon: -16.272 }
];

const STORAGE_KEY = "sn_prayer_state_v1";
const PUBLISH_URL = "https://example.sn";
const ADMIN_TOKEN = "REPLACE_WITH_YOUR_TOKEN";

const PRAYER_ORDER = [
  { key: "Sube", label: "Subë" },
  { key: "Tisbaar", label: "Tisbaar" },
  { key: "Takusaan", label: "Takusaan" },
  { key: "Timis", label: "Timis" },
  { key: "Gee", label: "Géé" }
];

const DEFAULT_STATE = {
  lockedDepartment: null,
  previewDepartment: DEPARTMENTS.find((d) => d.id === "fatick"),
  offsets: { SubeMargin: 5, Timis: 5, Gee: 0 },
  mosqueOverrides: {}
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      offsets: { ...DEFAULT_STATE.offsets, ...(parsed.offsets || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getNearestFour(lat, lon) {
  return DEPARTMENTS.map((d) => ({
    ...d,
    km: Math.round(distanceKm(lat, lon, d.lat, d.lon))
  }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 4);
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(total) {
  const wrapped = ((Math.round(total) % 1440) + 1440) % 1440;
  const hh = String(Math.floor(wrapped / 60)).padStart(2, "0");
  const mm = String(wrapped % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

function computeSolarUTC(date, lat, lon) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const doy = Math.floor((date.getTime() - start) / 86400000);
  const rad = Math.PI / 180;
  const gamma = ((2 * Math.PI) / 365) * (doy - 1);
  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  function hourAngle(zenithDeg) {
    const cosH =
      Math.cos(zenithDeg * rad) / (Math.cos(lat * rad) * Math.cos(decl)) -
      Math.tan(lat * rad) * Math.tan(decl);
    return Math.acos(Math.min(1, Math.max(-1, cosH))) / rad;
  }

  const haSun = hourAngle(90.833);
  const haIsha = hourAngle(107);
  return {
    sunrise: 720 - 4 * (lon + haSun) - eqTime,
    sunset: 720 - 4 * (lon - haSun) - eqTime,
    gee: 720 - 4 * (lon - haIsha) - eqTime
  };
}

function getStandingFixed(date) {
  const mmdd = (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
  const isShortSeason = mmdd >= 915 || mmdd <= 205;
  return {
    Tisbaar: "14:15",
    Takusaan: isShortSeason ? "16:45" : "17:00"
  };
}

function getThursdayAnchor(now, timisMinutes) {
  const day = now.getUTCDay();
  const daysSinceThu = (day - 4 + 7) % 7;
  const anchor = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - daysSinceThu)
  );
  if (daysSinceThu === 0) {
    const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes();
    if (nowMin < timisMinutes) {
      anchor.setUTCDate(anchor.getUTCDate() - 7);
    }
  }
  return anchor;
}

function buildCycleTimes(dept, now, offsets, mosqueOverrides) {
  const roughSolar = computeSolarUTC(now, dept.lat, dept.lon);
  const anchor = getThursdayAnchor(now, roughSolar.sunset + offsets.Timis);
  const cycleKey = anchor.toISOString().slice(0, 10);

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(anchor.getTime() + i * 86400000);
    return computeSolarUTC(d, dept.lat, dept.lon);
  });

  const standing = getStandingFixed(anchor);
  const derived = {
    Sube: fromMinutes(median(days.map((d) => d.sunrise)) - 60 + offsets.SubeMargin),
    Tisbaar: standing.Tisbaar,
    Takusaan: standing.Takusaan,
    Timis: fromMinutes(median(days.map((d) => d.sunset)) + offsets.Timis),
    Gee: fromMinutes(median(days.map((d) => d.gee)) + offsets.Gee)
  };

  const override = mosqueOverrides[cycleKey] || {};
  const times = {};
  for (const p of PRAYER_ORDER) {
    times[p.key] = override[p.key] ?? derived[p.key];
  }

  const endAnchor = new Date(anchor.getTime() + 7 * 86400000);
  const fmt = new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC"
  });
  return {
    cycleKey,
    subtitle: `Sem. du ${fmt.format(anchor)} au ${fmt.format(endAnchor)}`,
    times,
    hasOverride: Object.keys(override).length > 0
  };
}
