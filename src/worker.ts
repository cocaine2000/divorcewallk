/**
 * Native Cloudflare Worker entrypoint for divorcewalk.com
 * - Handles POST /api/newsletter -> Brevo Double Opt-In API
 * - Serves all static Astro pages & assets via env.ASSETS
 */

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  BREVO_API_KEY?: string;
  BREVO_LIST_ID?: string;
  BREVO_DOI_TEMPLATE_ID?: string;
  BREVO_DOI_REDIRECT_URL?: string;
}

async function handleNewsletterPost(request: Request, env: Env): Promise<Response> {
  if (!env.BREVO_API_KEY || !env.BREVO_LIST_ID || !env.BREVO_DOI_TEMPLATE_ID) {
    return new Response(
      JSON.stringify({
        ok: false,
        mode: 'unconfigured',
        message: 'Newsletter service is not yet configured in Cloudflare Worker secrets.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body: { email?: string; stage?: string; source?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, message: 'Invalid JSON payload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const email = (body.email || '').trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ ok: false, message: 'Please enter a valid email address.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const allowedStages = new Set(['exploring', 'preparing', 'responded', 'post_divorce', '']);
  const stage = allowedStages.has(body.stage || '') ? body.stage || '' : '';

  const listId = Number(String(env.BREVO_LIST_ID).trim().replace(/^#/, ''));
  const templateId = Number(String(env.BREVO_DOI_TEMPLATE_ID).trim().replace(/^#/, ''));
  if (!Number.isInteger(listId) || listId <= 0 || !Number.isInteger(templateId) || templateId <= 0) {
    console.error('Brevo config error: non-numeric listId or templateId');
    return new Response(
      JSON.stringify({
        ok: false,
        code: 'invalid_config_ids',
        message: 'Newsletter configuration error: List ID and Template ID must be numeric.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const brevoRes = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY.trim(),
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email,
      includeListIds: [listId],
      templateId,
      redirectionUrl: (env.BREVO_DOI_REDIRECT_URL || 'https://divorcewalk.com/nj/divorce/?confirmed=1').trim(),
      attributes: {
        STATE_CODE: 'NJ',
        DIVORCE_STAGE: stage || 'unspecified',
        SIGNUP_SOURCE: (body.source || 'site-form').slice(0, 80),
        CONSENT_VERSION: 'v1.1',
      },
    }),
  });

  if (!brevoRes.ok) {
    let brevoCode = 'upstream_error';
    let brevoMessage = '';
    try {
      const errJson = (await brevoRes.json()) as { code?: string; message?: string };
      brevoCode = errJson.code || brevoCode;
      brevoMessage = errJson.message || '';
    } catch {
      // Non-JSON error response from upstream
    }
    console.error('Brevo DOI error:', brevoRes.status, brevoCode, brevoMessage);
    return new Response(
      JSON.stringify({
        ok: false,
        brevoStatus: brevoRes.status,
        brevoCode,
        brevoDetail: brevoMessage,
        message: 'Could not send confirmation email right now. Please try again later.',
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return new Response(
    JSON.stringify({
      ok: true,
      message: 'Check your private inbox to confirm your subscription (sent from news.divorcewalk.com).',
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/newsletter' && request.method === 'POST') {
      return handleNewsletterPost(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
