import React, { useState } from 'react';
import { Search, Loader2, Copy, Check, FileText, AlertCircle } from 'lucide-react';

// Use environment variable in production, or fallback to relative path locally
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [briefData, setBriefData] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBriefData(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/research`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to generate prospect brief');
      }

      setBriefData(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (briefData?.brief) {
      navigator.clipboard.writeText(briefData.brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', color: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <Search size={28} color="#2563eb" />
          LinkedIn Prospect Research Agent
        </h1>
        <p style={{ color: '#4b5563' }}>
          Paste a LinkedIn profile URL to generate an AI-powered sales research briefing using Gemini.
        </p>
      </header>

      <form onSubmit={handleSubmit} style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="https://www.linkedin.com/in/alex-rivera"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            style={{
              flex: 1,
              padding: '12px 16px',
              fontSize: '1rem',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={loading || !url.trim()}
            style={{
              padding: '12px 24px',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#ffffff',
              backgroundColor: loading ? '#93c5fd' : '#2563eb',
              border: 'none',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Prospect'
            )}
          </button>
        </div>
      </form>

      {error && (
        <div style={{ padding: '16px', backgroundColor: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '8px', color: '#991b1b', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {briefData && (
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f3f4f6', paddingBottom: '16px', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '1.25rem', margin: 0, color: '#1f2937', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={20} color="#2563eb" />
              Prospect Brief: {briefData.name}
            </h2>
            <button
              onClick={handleCopy}
              style={{
                padding: '8px 14px',
                fontSize: '0.875rem',
                color: '#374151',
                backgroundColor: '#f3f4f6',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {copied ? <Check size={16} color="#16a34a" /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Brief'}
            </button>
          </div>

          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'monospace', backgroundColor: '#f9fafb', padding: '16px', borderRadius: '8px', fontSize: '0.9rem', color: '#374151', border: '1px solid #f3f4f6' }}>
            {briefData.brief}
          </pre>

          <p style={{ marginTop: '16px', fontSize: '0.8rem', color: '#6b7280', fontStyle: 'italic' }}>
            ✔ Report saved to disk at: <code>{briefData.savedPath}</code>
          </p>
        </div>
      )}
    </div>
  );
}