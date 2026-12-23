// GBP→HKD for the living line: a year of ECB reference rates via Frankfurter
// (free, no key, CORS-enabled). Used at build time and refreshed in the browser.

export interface FxSeries {
    dates: string[];
    values: number[];
}

const DAY = 86_400_000;

/** The past year of daily GBP→HKD reference rates. */
export function fxUrl(now = Date.now()) {
    const from = new Date(now - 365 * DAY).toISOString().slice(0, 10);
    return `https://api.frankfurter.dev/v1/${from}..?base=GBP&symbols=HKD`;
}

export function parseFx(json: unknown): FxSeries | null {
    const rates = (json as { rates?: Record<string, { HKD?: number }> })?.rates;
    if (!rates) return null;
    const entries = Object.entries(rates)
        .filter(([, r]) => typeof r?.HKD === 'number')
        .sort(([a], [b]) => (a < b ? -1 : 1));
    if (entries.length < 20) return null;
    return {
        dates: entries.map(([d]) => d),
        values: entries.map(([, r]) => r.HKD!)
    };
}

/** Browser fetch. The build uses fetchFxAtBuild (fx.server.ts) instead. */
export async function fetchFx(timeoutMs = 8000): Promise<FxSeries | null> {
    try {
        const res = await fetch(fxUrl(), {
            signal: AbortSignal.timeout(timeoutMs)
        });
        return res.ok ? parseFx(await res.json()) : null;
    } catch {
        return null;
    }
}

/** A still, gentle line for when no data is available. */
export const stillSeries: FxSeries = {
    dates: [],
    values: Array.from({ length: 120 }, (_, i) => Math.sin(i / 14) * 0.2)
};

/** 0 (calm) to 1 (restless), from the last month's annualised volatility. */
export function restlessness(values: number[]): number {
    const recent = values.slice(-31);
    const returns = recent.slice(1).map((v, i) => Math.log(v / recent[i]));
    if (returns.length < 5) return 0.2;
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance =
        returns.reduce((a, b) => a + (b - mean) ** 2, 0) / returns.length;
    const annualised = Math.sqrt(variance * 252);
    return Math.min(1, Math.max(0, (annualised - 0.03) / 0.12));
}

/** Centred moving average, so the line reads as a stroke, not a chart. */
function smooth(values: number[], window = 9) {
    const half = Math.floor(window / 2);
    return values.map((_, i) => {
        const slice = values.slice(Math.max(0, i - half), i + half + 1);
        return slice.reduce((a, b) => a + b, 0) / slice.length;
    });
}

/** Smooth, thin out to ~80 points, and fit into a w×h box. */
export function toPoints(values: number[], w: number, h: number) {
    const smoothed = smooth(values);
    const step = Math.max(1, Math.floor(smoothed.length / 80));
    const kept = smoothed.filter(
        (_, i) => i % step === 0 || i === smoothed.length - 1
    );
    const lo = Math.min(...kept);
    const hi = Math.max(...kept);
    const span = hi - lo || 1;
    const pad = h * 0.15;
    return kept.map(
        (v, i) =>
            [
                (i / (kept.length - 1)) * w,
                pad + (1 - (v - lo) / span) * (h - 2 * pad)
            ] as const
    );
}

/** A slow travelling wobble; `amp` is restlessness (0–1). */
export function wobble(x: number, h: number, amp: number, phase: number) {
    const calm = 0.012 * Math.sin(x * 0.009 + phase * 0.7);
    const restless =
        amp *
        0.06 *
        Math.sin(x * 0.012 + phase) *
        Math.sin(x * 0.004 - phase * 0.6);
    return h * (calm + restless);
}

/** Smooth SVG curve (Catmull-Rom as cubic Béziers) with the wobble on top. */
export function pathD(
    points: ReadonlyArray<readonly [number, number]>,
    h: number,
    amp: number,
    phase: number,
    dy = 0
) {
    const p = points.map(
        ([x, y]) => [x, y + wobble(x, h, amp, phase) + dy] as const
    );
    const f = (n: number) => n.toFixed(1);
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
        const [x0, y0] = p[Math.max(0, i - 1)];
        const [x1, y1] = p[i];
        const [x2, y2] = p[i + 1];
        const [x3, y3] = p[Math.min(p.length - 1, i + 2)];
        d += `C${f(x1 + (x2 - x0) / 6)} ${f(y1 + (y2 - y0) / 6)} ${f(x2 - (x3 - x1) / 6)} ${f(y2 - (y3 - y1) / 6)} ${f(x2)} ${f(y2)}`;
    }
    return d;
}

/** Height of the drawn curve (before wobble) at x, by linear interpolation. */
export function curveY(
    points: ReadonlyArray<readonly [number, number]>,
    x: number
) {
    for (let i = 1; i < points.length; i++) {
        const [x1, y1] = points[i];
        if (x1 >= x) {
            const [x0, y0] = points[i - 1];
            return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1);
        }
    }
    return points.at(-1)![1];
}

/** "£1 = HK$10.00 on 23 Dec 2026" */
export function rateText(value: number, isoDate: string) {
    const date = new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
    });
    return `£1 = HK$${value.toFixed(2)} on ${date}`;
}

export function captionFor(series: FxSeries | null): string {
    if (!series)
        return 'The exchange rate is unavailable right now, so this line is still.';
    return rateText(series.values.at(-1)!, series.dates.at(-1)!);
}
