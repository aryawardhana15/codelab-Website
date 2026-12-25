import { inject, type DispatchFunc } from 'light-my-request';
import app from '@/server/app';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Metode = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS';

// Dihitung ulang oleh hosting, jadi tidak ikut diteruskan.
const DILEWATI = new Set(['connection', 'content-length', 'transfer-encoding', 'keep-alive']);

/** Meneruskan semua permintaan /api/* ke aplikasi Express di src/server. */
async function teruskan(req: Request) {
  const { pathname, search } = new URL(req.url);
  const isi = req.method === 'GET' ? undefined : Buffer.from(await req.arrayBuffer());

  const hasil = await inject(app as unknown as DispatchFunc, {
    method: req.method as Metode,
    url: pathname + search,
    headers: Object.fromEntries([...req.headers].filter(([nama]) => !DILEWATI.has(nama))),
    payload: isi?.length ? isi : undefined,
  });

  const headers = new Headers();
  for (const [nama, nilai] of Object.entries(hasil.headers)) {
    if (nilai === undefined || DILEWATI.has(nama)) continue;
    for (const n of Array.isArray(nilai) ? nilai : [nilai]) headers.append(nama, String(n));
  }
  const tanpaIsi = hasil.statusCode === 204 || hasil.statusCode === 304;
  return new Response(tanpaIsi ? null : new Uint8Array(hasil.rawPayload), { status: hasil.statusCode, headers });
}

export { teruskan as GET, teruskan as POST, teruskan as PUT, teruskan as PATCH, teruskan as DELETE, teruskan as OPTIONS };
