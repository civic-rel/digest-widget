// Morning digest: shows the stories that a scheduled Claude task writes into data.json each morning.
// data.json: { at, stories: [{ title, source, url }] }, most important first.
const P = (light, dark) => ({ light, dark });
const GROUND = P("#FAF8F3", "#14161B"), INK = P("#111111", "#F2F0EA"), GRAY = P("#111111B3", "#F2F0EAB3"), RED = P("#B3261E", "#FF8A80");
const LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const DAY = 86400000, OLD = 2 * DAY + 3600000;
// Links open only for these publishers (the widget's "hosts").
const HOSTS = ["www.whitehouse.gov", "www.war.gov", "www.politico.com", "www.govexec.com", "www.nextgov.com", "www.axios.com", "www.brookings.edu", "www.csis.org"];
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const text = v => (typeof v === "string" ? v.trim() : "");
const hostOk = u => { const m = /^https:\/\/([^/]+)\//.exec(u); return !!m && HOSTS.includes(m[1]); };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const lk = (p, h, node) => (hostOk(p.url) ? Link(p.url, { height: h, ...LEFT }, node) : node);
const src = (p, z) => t(p.source, z, "regular", { color: RED, ...LEFT });
// one story: source over headline, in a row of fixed height
const row = (p, h, z, lines) => lk(p, h, VStack({ align: "leading", spacing: 4, height: h, ...LEFT }, src(p, z), t(p.title, z, "semibold", { lineLimit: lines, ...LEFT })));

widget = {
  layout: 2,
  initialState: { at: 0, stories: [] }, refreshMinutes: 60,
  // The iPhone puts the newest data.json into storage under "data", also with the app closed, and then runs load().
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN;
    ctx.state.at = isNaN(at) ? 0 : at;
    ctx.state.stories = (d && Array.isArray(d.stories) ? d.stories : []).filter(p => p && text(p.title)).slice(0, 12)
      .map(p => ({ title: text(p.title), source: text(p.source) || "News", url: text(p.url) }));
  },
  timeline(ctx) { return [{ at: ctx.state.at + Math.max(OLD, DAY), state: {} }]; },
  render(ctx) {
    const f = ctx.family, s = ctx.state, list = s.stories, H = ctx.height, small = f === "small", med = f === "medium", wide = f === "extraWide";
    const old = s.at > 0 && ctx.now - s.at >= OLD;
    const day = s.at ? formatOf(ctx.locale, { weekday: "long", month: "short", day: "numeric", timeZone: ctx.timeZone }).format(new Date(s.at)) : "";
    const meta = (z, w = "regular") => (old ? HStack({ spacing: 4, ...LEFT }, t("Age", z, w, { color: GRAY }), Text({ date: s.at, style: "relative", font: z, color: GRAY, lineLimit: 1, ...LEFT }))
      : t(day || "Morning digest", z, w, { color: GRAY, ...LEFT }));
    const base = { containerBackground: { linear: [GROUND, GROUND] }, tint: RED, color: INK, lineGap: 1, padding: 4, spacing: 0, align: "leading", maxWidth: "infinity", maxHeight: "infinity" };
    // No story: no run yet, or a run that found nothing.
    if (!list.length) return VStack({ ...base, padding: { horizontal: 4, bottom: 4 } }, Icon("sun-horizon", { font: 28, color: RED }), Spacer(), meta(small ? 13 : 15),
      t(s.at ? "Nothing new today" : "No digest yet", small ? 17 : 20, "bold", { padding: { top: 4 }, lineLimit: 2, minScale: 0.8, ...LEFT }));
    // small: one story a page, all stories on the pages
    if (small) { const h = H - 32 - 32, wd = s.at ? formatOf(ctx.locale, { weekday: "short", timeZone: ctx.timeZone }).format(new Date(s.at)) : "";
      return VStack({ ...base, padding: { horizontal: 4 } }, List({ id: "digest", spacing: 0 }, list.map(p => lk(p, h, VStack({ align: "leading", spacing: 4, height: h, ...LEFT }, t(p.source + " · " + wd, 13, "regular", { color: RED, ...LEFT }), t(p.title, 13, "semibold", { lineLimit: 4, ...LEFT })))))); }
    if (med) return VStack({ ...base, padding: { horizontal: 4 } }, List({ id: "digest", spacing: 0 }, Header({ height: 32 }, meta(13, "semibold")), list.map(p => row(p, 47, 13, 1))));
    // large, extraLarge, extraWide: the lead story on top, the others as rows under a Header
    const lead = list[0], rest = list.slice(1), top = 72, room = (wide ? H - 32 : H - 32 - top - 8) - 32, n = Math.max(1, Math.floor(room / 52)), rh = Math.floor(room / n);
    const hero = VStack({ align: "leading", spacing: 4, height: top, ...LEFT }, src(lead, 13), lk(lead, 50, t(lead.title, 20, "bold", { lineLimit: 2, height: 50, ...LEFT })));
    const rows = List({ id: "digest", spacing: 0 }, Header({ height: 32 }, meta(15, "semibold")), rest.map(p => row(p, rh, 13, 1)));
    if (wide) return HStack({ ...base, spacing: 32, align: "top", padding: { horizontal: 4 } }, VStack({ width: 335, align: "leading", spacing: 8, ...LEFT }, hero, Spacer()), VStack({ width: 335 }, rows));
    return VStack({ ...base, spacing: 8, padding: { horizontal: 4 } }, hero, rows);
  },
};
