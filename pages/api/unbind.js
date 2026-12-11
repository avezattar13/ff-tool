const BASE_URL = 'https://avez-ff-bind.vercel.app';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { access_token, email, otp } = req.body || {};

  if (!access_token || !email || !otp) {
    return res.status(400).json({
      error: 'access_token, email and otp are all required',
    });
  }

  const url = new URL(`${BASE_URL}/unbind`);
  url.searchParams.set('access_token', access_token);
  url.searchParams.set('email', email);
  url.searchParams.set('otp', otp);

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const upstream = await fetch(url.toString(), {
      method: 'GET',
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const text = await upstream.text();

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }

    return res.status(200).json({
      ok: true,
      status: upstream.status,
      response: parsed,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error:
        err.name === 'AbortError'
          ? 'Request timed out after 15 seconds.'
          : `Request failed: ${err.message}`,
    });
  }
}
