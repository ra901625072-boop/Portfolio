import nodemailer from 'nodemailer';

const ALLOWED_SCOPES = new Set([
  'Full-Stack App',
  'AI System / Agent',
  'Unity Game',
  'Android App',
  'Full-Time Role',
]);

const ALLOWED_HOSTNAMES = new Set(['portfolioakshay.in', 'www.portfolioakshay.in']);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 16_384;
const MIN_SUBMIT_MS = 800;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  scope?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\0-\x1F\x7F]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }

  if (ALLOWED_HOSTNAMES.has(originUrl.hostname)) return true;

  if (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1') {
    return true;
  }

  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (host && originUrl.host.toLowerCase() === host.toLowerCase()) {
    return true;
  }

  const vercelHost = process.env.VERCEL_URL?.trim().toLowerCase();
  const vercelBranchHost = process.env.VERCEL_BRANCH_URL?.trim().toLowerCase();
  const vercelProdHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim().toLowerCase();
  const originHost = originUrl.host.toLowerCase();

  return Boolean(
    (vercelHost && originHost === vercelHost) ||
      (vercelBranchHost && originHost === vercelBranchHost) ||
      (vercelProdHost && originHost === vercelProdHost)
  );
}

function methodNotAllowed(): Response {
  return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
}

export function GET(): Response {
  return methodNotAllowed();
}

export function PUT(): Response {
  return methodNotAllowed();
}

export function PATCH(): Response {
  return methodNotAllowed();
}

export function DELETE(): Response {
  return methodNotAllowed();
}

export async function POST(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin.' }, 403);
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ error: 'Expected application/json request body.' }, 415);
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Message payload is too large.' }, 413);
    }
  }

  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ error: 'Could not read request body.' }, 400);
  }

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Message payload is too large.' }, 413);
  }

  let payload: ContactPayload;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ error: 'Invalid request payload.' }, 400);
    }
    payload = parsed as ContactPayload;
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
  }

  // Silently accept likely bot submissions (filled honeypot or unrealistically fast submit)
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  if (typeof payload.startedAt === 'number' && Number.isFinite(payload.startedAt)) {
    const elapsedMs = Date.now() - payload.startedAt;
    if (elapsedMs >= 0 && elapsedMs < MIN_SUBMIT_MS) {
      return jsonResponse({ ok: true }, 200);
    }
  }

  const rawName = typeof payload.name === 'string' ? stripHeaderControls(payload.name) : '';
  const rawEmail = typeof payload.email === 'string' ? payload.email.trim() : '';
  const rawScope = typeof payload.scope === 'string' ? stripHeaderControls(payload.scope) : '';
  const rawMessage =
    typeof payload.message === 'string'
      ? payload.message.replace(/\r\n/g, '\n').replace(/\0/g, '').trim()
      : '';

  if (rawName.length < 2 || rawName.length > 100) {
    return jsonResponse({ error: 'Please enter your name (2 to 100 characters).' }, 400);
  }

  if (
    rawEmail.length === 0 ||
    rawEmail.length > 254 ||
    /[\r\n\s]/.test(rawEmail) ||
    !EMAIL_PATTERN.test(rawEmail)
  ) {
    return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
  }

  if (!ALLOWED_SCOPES.has(rawScope)) {
    return jsonResponse({ error: 'Please select a valid topic.' }, 400);
  }

  if (rawMessage.length < 5 || rawMessage.length > 4000) {
    return jsonResponse({ error: 'Please write a message (5 to 4000 characters).' }, 400);
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;

  if (!gmailUser || !gmailPass || !toEmail) {
    console.error('[contact] Missing required mail environment variables.');
    return jsonResponse(
      { error: 'Email service is temporarily unavailable. Please email me directly.' },
      500
    );
  }

  const now = new Date();
  const formattedIst = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(now);
  const timestamp = `${formattedIst} IST (${now.toISOString()})`;

  const subject = `[Portfolio] ${rawScope} — ${rawName}`;
  const textBody = [
    'New message from your portfolio contact form',
    '---------------------------------------------',
    `Name:  ${rawName}`,
    `Email: ${rawEmail}`,
    `Topic: ${rawScope}`,
    `Sent:  ${timestamp}`,
    '',
    'Message:',
    rawMessage,
    '',
    '---',
    'Tip: Hit Reply in Gmail to respond directly to this visitor.',
  ].join('\n');

  const safeNameHtml = escapeHtml(rawName);
  const safeEmailHtml = escapeHtml(rawEmail);
  const safeScopeHtml = escapeHtml(rawScope);
  const safeMessageHtml = escapeHtml(rawMessage).replace(/\n/g, '<br>');
  const safeTimestampHtml = escapeHtml(timestamp);

  const htmlBody = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f4f6fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0e1116;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:#0a0d12;color:#f1f4f8;">
          <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8c97ab;">Portfolio Inquiry</p>
          <h1 style="margin:0;font-size:20px;font-weight:600;">${safeScopeHtml}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;border-collapse:collapse;">
            <tr>
              <td style="padding:6px 0;width:88px;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#566070;">Name</td>
              <td style="padding:6px 0;font-size:15px;font-weight:600;color:#0e1116;">${safeNameHtml}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#566070;">Email</td>
              <td style="padding:6px 0;font-size:15px;"><a href="mailto:${safeEmailHtml}" style="color:#1d4ed8;text-decoration:none;">${safeEmailHtml}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#566070;">Topic</td>
              <td style="padding:6px 0;font-size:15px;color:#0e1116;">${safeScopeHtml}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#566070;">Sent</td>
              <td style="padding:6px 0;font-size:13px;color:#566070;">${safeTimestampHtml}</td>
            </tr>
          </table>
          <div style="padding:16px 18px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
            <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#566070;">Message</p>
            <p style="margin:0;font-size:15px;line-height:1.6;color:#0e1116;">${safeMessageHtml}</p>
          </div>
          <p style="margin:18px 0 0;font-size:12px;color:#566070;">Hit <strong>Reply</strong> to respond directly to ${safeNameHtml} (${safeEmailHtml}).</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  try {
    await transporter.sendMail({
      from: { name: 'Portfolio Contact', address: gmailUser },
      to: toEmail,
      replyTo: { name: rawName, address: rawEmail },
      subject,
      text: textBody,
      html: htmlBody,
    });
  } catch (err: unknown) {
    const smtpErr = err as { code?: unknown; responseCode?: unknown; message?: unknown };
    console.error('[contact] Mail send failed:', {
      code: smtpErr?.code,
      responseCode: smtpErr?.responseCode,
      message: smtpErr?.message,
    });
    return jsonResponse(
      { error: 'Could not send your message right now. Please try again or email me directly.' },
      502
    );
  }

  return jsonResponse({ ok: true }, 200);
}
