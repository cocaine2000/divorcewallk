/**
 * Cloudflare Pages Function: POST /api/newsletter
 *
 * Connects DivorceWalk's discreet newsletter form to Brevo's Double Opt-In API.
 * Required Cloudflare environment variables (Secrets):
 *   - BREVO_API_KEY           (Brevo v3 API key)
 *   - BREVO_LIST_ID           (Numeric Brevo list ID for NJ Subscribers)
 *   - BREVO_DOI_TEMPLATE_ID   (Numeric Brevo Double Opt-In template ID)
 *   - BREVO_DOI_REDIRECT_URL  (e.g. https://divorcewalk.com/nj/divorce/?confirmed=1)
 * Optional:
 *   - TURNSTILE_SECRET_KEY    (Cloudflare Turnstile secret if enabled)
 */

interface Env {
  BREVO_API_KEY?: string;
  BREVO_LIST_ID?: string;
  BREVO_DOI_TEMPLATE_ID?: string;
  BREVO_DOI_REDIRECT_URL?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (!env.BREVO_API_KEY || !env.BREVO_LIST_ID || !env.BREVO_DOI_TEMPLATE_ID) {
    return new Response(
      JSON.stringify({
        ok: false,
        mode: 'unconfigured',
        message: 'Newsletter service is not yet configured in environment secrets.',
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
  const stage = allowedStages.has(body.stage || '') ? (body.stage || '') : '';

  const brevoRes = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email,
      includeListIds: [Number(env.BREVO_LIST_ID)],
      templateId: Number(env.BREVO_DOI_TEMPLATE_ID),
      redirectionUrl: env.BREVO_DOI_REDIRECT_URL || 'https://divorcewalk.com/nj/divorce/?confirmed=1',
      attributes: {
        STATE_CODE: 'NJ',
        DIVORCE_STAGE: stage || 'unspecified',
        SIGNUP_SOURCE: (body.source || 'site-form').slice(0, 80),
        CONSENT_VERSION: 'v1.1',
      },
    }),
  });

  if (!brevoRes.ok) {
    return new Response(
      JSON.stringify({
        ok: false,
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
