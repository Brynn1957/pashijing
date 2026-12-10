/*
 * 可选：AI 批改代理（Cloudflare Worker）
 *
 * 什么时候需要：想把 App 分享给家人/学生用，但不想把 API Key 给他们。
 * 代理替所有人补上你的 Key，App 设置里只填“代理地址”即可。
 *
 * 部署（免费额度足够个人使用）：
 *   1. 登录 Cloudflare → Workers & Pages → Create → Worker，把这个文件的内容粘贴进去，Deploy
 *   2. Worker 的 Settings → Variables and Secrets 里添加：
 *        ANTHROPIC_API_KEY  （类型选 Secret）你的 API Key
 *        ALLOWED_ORIGIN     （可选）App 的网址来源，例如 https://yourname.github.io ，填了以后只有这个网站能用
 *   3. 把 Worker 的网址（https://xxx.workers.dev）填到 App 设置 → AI 批改 → 高级：代理地址
 *
 * 注意：知道代理地址的人都能用你的额度。建议设置 ALLOWED_ORIGIN，并在 Anthropic 控制台给这个 Key 设月度花费上限。
 */
const ALLOWED_MODELS = ['claude-opus-5-5'];

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowOrigin = env.ALLOWED_ORIGIN ? (origin === env.ALLOWED_ORIGIN ? origin : '') : '*';
    const cors = {
      'Access-Control-Allow-Origin': allowOrigin || 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': '*',
      'Access-Control-Max-Age': '86400'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/v1/messages') return new Response('Not found', { status: 404, headers: cors });
    if (env.ALLOWED_ORIGIN && !allowOrigin) return new Response('Forbidden', { status: 403, headers: cors });

    const body = await request.text();
    let model = '';
    try { model = JSON.parse(body).model; } catch { }
    if (!ALLOWED_MODELS.includes(model)) return new Response('Model not allowed', { status: 400, headers: cors });

    const headers = new Headers();
    headers.set('content-type', 'application/json');
    headers.set('x-api-key', env.ANTHROPIC_API_KEY);
    for (const h of ['anthropic-version', 'anthropic-beta']) {
      const v = request.headers.get(h);
      if (v) headers.set(h, v);
    }
    const upstream = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers, body });
    const out = new Response(upstream.body, upstream);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  }
};
