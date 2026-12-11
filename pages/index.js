import { useState } from 'react';

export default function Home() {
  return (
    <div className="container">
      <h1>Garena Tool</h1>
      <p className="subtitle">Send OTP &amp; Unbind Email</p>

      <div className="sections">
        <SendOtpSection />
        <UnbindSection />
      </div>
    </div>
  );
}

/* ---------------- Section 1: Send OTP ---------------- */
function SendOtpSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isError, setIsError] = useState(false);

  async function handleSend(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setIsError(false);

    try {
      const r = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await r.json();

      if (data.ok) {
        setResult(
          `HTTP ${data.status}\n\n${data.response || '(empty response)'}`
        );
        setIsError(false);
      } else {
        setResult(`❌ ${data.error}`);
        setIsError(true);
      }
    } catch (err) {
      setResult(`❌ Network error: ${err.message}`);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>📧 Send OTP</h2>
      <form onSubmit={handleSend}>
        <div className="field">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading || !email}>
          {loading ? 'Sending...' : 'Send OTP'}
        </button>
      </form>

      {result !== null && (
        <>
          <div
            className={`status-badge ${isError ? 'status-err' : 'status-ok'}`}
          >
            {isError ? 'ERROR' : 'RESPONSE'}
          </div>
          <div className={`result ${isError ? 'error' : ''}`}>{result}</div>
        </>
      )}
    </div>
  );
}

/* ---------------- Section 2: Unbind ---------------- */
function UnbindSection() {
  const [accessToken, setAccessToken] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isError, setIsError] = useState(false);

  async function handleUnbind(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setIsError(false);

    try {
      const r = await fetch('/api/unbind', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_token: accessToken,
          email,
          otp,
        }),
      });
      const data = await r.json();

      if (data.ok) {
        setResult(
          `HTTP ${data.status}\n\n${JSON.stringify(data.response, null, 2)}`
        );
        setIsError(false);
      } else {
        setResult(`❌ ${data.error}`);
        setIsError(true);
      }
    } catch (err) {
      setResult(`❌ Network error: ${err.message}`);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>🔓 Unbind Email</h2>
      <form onSubmit={handleUnbind}>
        <div className="field">
          <label>Access Token</label>
          <input
            type="text"
            placeholder="Paste access token"
            value={accessToken}
            onChange={(e) => setAccessToken(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label>OTP</label>
          <input
            type="text"
            placeholder="6-digit code"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading || !accessToken || !email || !otp}
        >
          {loading ? 'Unbinding...' : 'Unbind'}
        </button>
      </form>

      {result !== null && (
        <>
          <div
            className={`status-badge ${isError ? 'status-err' : 'status-ok'}`}
          >
            {isError ? 'ERROR' : 'RESPONSE'}
          </div>
          <div className={`result ${isError ? 'error' : ''}`}>{result}</div>
        </>
      )}
    </div>
  );
}
