// Vercel Serverless Function – proxy per llegir pass.txt sense CORS
// El navegador crida /api/teacher-pass i aquest endpoint llegeix
// ferraneloi.com/pass.txt des del servidor (sense restriccions CORS)

export default async function handler(request, response) {
  const REMOTE_URL = 'https://ferraneloi.com/pass.txt';

  try {
    const res = await fetch(REMOTE_URL);

    if (!res.ok) {
      return response.status(502).json({ error: `Remote fetch failed: ${res.status}` });
    }

    const text = await res.text();
    const password = text.trim();

    // No cachear: volem sempre el valor actual del fitxer
    response.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    response.status(200).send(password);

  } catch (err) {
    console.error('[teacher-pass] Error fetching remote password:', err);
    response.status(500).json({ error: 'Internal server error' });
  }
}
