import crypto from 'node:crypto';
import { revalidateTag, revalidatePath } from 'next/cache';

export async function GET() {
  return Response.json({
    status: 'ok',
    message: 'Venner SEO Webhook endpoint is active and listening for events.',
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const sig = req.headers.get('x-venner-signature') ?? ''; // e.g., "t=...,v1=..."

    const t = sig.match(/t=(\d+)/)?.[1];
    const v1 = sig.match(/v1=([a-f0-9]+)/)?.[1];

    const secret = process.env.VENNER_WEBHOOK_SECRET;
    if (!secret) {
      console.error('VENNER_WEBHOOK_SECRET is not configured on the server');
      return new Response('Webhook secret not configured', { status: 500 });
    }

    if (!t || !v1) {
      return new Response('Missing or malformed signature', { status: 401 });
    }

    const expected = crypto
      .createHmac('sha256', secret)
      .update(`${t}.${body}`)
      .digest('hex');

    const v1Buf = Buffer.from(v1);
    const expectedBuf = Buffer.from(expected);

    if (v1Buf.length !== expectedBuf.length || !crypto.timingSafeEqual(v1Buf, expectedBuf)) {
      return new Response('Bad signature', { status: 401 });
    }

    let payload: any = {};
    try {
      payload = JSON.parse(body);
    } catch {
      return new Response('Invalid JSON payload', { status: 400 });
    }

    const { event, article } = payload;
    console.log(`[Venner Webhook] Event '${event}' received for article:`, article?.slug || 'unknown');

    // Invalidate cached tagged requests
    try {
      revalidateTag('venner', 'max');
    } catch (tagErr) {
      console.warn('[Venner Webhook] revalidateTag warning:', tagErr);
    }

    // Invalidate blog listing and specific article path
    try {
      revalidatePath('/blog');
      if (article?.slug) {
        revalidatePath(`/blog/${article.slug}`);
      }
    } catch (pathErr) {
      console.warn('[Venner Webhook] revalidatePath warning:', pathErr);
    }

    return Response.json({
      success: true,
      url: article?.url || null,
    });
  } catch (err: any) {
    console.error('[Venner Webhook] Error processing webhook:', err);
    return new Response('Internal server error', { status: 500 });
  }
}
