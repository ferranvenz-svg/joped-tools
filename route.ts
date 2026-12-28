import { NextRequest, NextResponse } from 'next/server';

const BASE = process.env.DINZ_BASE_URL || 'https://api.dinz.biz.id';
const BLOCKED = /(sms|otp|verify|verification|temporary.?number|phone.?number|nik|identity|device.?id|account.?creator|garena|porn|nsfw|adult|casino|gambl|betting|weapon|firearm)/i;
export async function GET(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = '/' + (params.path || []).join('/');
  if (!/^\/[a-zA-Z0-9_/-]+$/.test(path) || path.includes('..')) return NextResponse.json({ error: 'Invalid endpoint path' }, { status: 400 });
  if (BLOCKED.test(path)) return NextResponse.json({ error: 'Endpoint ini tidak tersedia di VENZO.' }, { status: 403 });
  const target = new URL(BASE + path);
  req.nextUrl.searchParams.forEach((value, key) => { if (key !== 'apikey') target.searchParams.set(key, value); });
  const key = process.env.DINZ_API_KEY;
  if (key) target.searchParams.set('apikey', key);
  try {
    const upstream = await fetch(target, { method: 'GET', headers: { accept: '*/*' }, cache: 'no-store', signal: AbortSignal.timeout(25000) });
    const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
    const body = await upstream.arrayBuffer();
    return new NextResponse(body, { status: upstream.status, headers: { 'content-type': contentType, 'cache-control': 'no-store', 'x-venzo-upstream-status': String(upstream.status) } });
  } catch {
    return NextResponse.json({ error: 'DINZ API tidak merespons. Coba lagi beberapa saat.' }, { status: 502 });
  }
}
