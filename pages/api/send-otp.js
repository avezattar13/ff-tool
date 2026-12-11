export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body || {};

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  const SERVER_URL =
    'https://100067.connect.garena.com/game/account_security/swap:send_otp';

  const headers = {
    'User-Agent':
      'GarenaMSDK/4.0.41(Z2357N ;Android 13;en;HK;app 2.123.1 2019117599;)',
    Accept: 'application/json',
    'Content-Type': 'application/x-www-form-urlencoded',
    Host: '100067.connect.garena.com',
    Connection: 'Keep-Alive',
  };

  const body = new URLSearchParams({
    app_id: '100067',
    email: email,
    locale: 'en_HK',
  });

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 60000);

    const upstream = await fetch(SERVER_URL, {
      method: 'POST',
      headers,
      body: body.toString(),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const text = await upstream.text();

    return res.status(200).json({
      ok: true,
      status: upstream.status,
      response: text,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error:
        err.name === 'AbortError'
          ? 'Request timed out (60s). Garena may be blocking the IP.'
          : `Request failed: ${err.message}`,
    });
  }
}
