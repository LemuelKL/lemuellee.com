// Build-time fetch of the GBP→HKD series.
// Uses node:https without keep-alive: Node's global fetch leaves a pooled
// socket open, which crashes `astro build` on exit on Windows (libuv
// "UV_HANDLE_CLOSING" assertion). A failed fetch returns null, and the page
// then shows a still line with a note saying so.
import { get } from 'node:https';
import { fxUrl, parseFx, type FxSeries } from './fx';

export function fetchFxAtBuild(timeoutMs = 8000): Promise<FxSeries | null> {
    return new Promise((resolve) => {
        const req = get(
            fxUrl(),
            { agent: false, timeout: timeoutMs },
            (res) => {
                if (res.statusCode !== 200) {
                    res.resume();
                    resolve(null);
                    return;
                }
                let body = '';
                res.setEncoding('utf8');
                res.on('data', (chunk) => (body += chunk));
                res.on('end', () => {
                    try {
                        resolve(parseFx(JSON.parse(body)));
                    } catch {
                        resolve(null);
                    }
                });
            }
        );
        req.on('timeout', () => req.destroy());
        req.on('error', () => resolve(null));
    });
}
