import { ImageResponse } from 'next/og';

export const alt = 'Grace Technologies — AI, Custom Software & Digital Growth';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #030712 0%, #0f172a 55%, #1e293b 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '999px',
              background: '#38bdf8',
            }}
          />
          <span
            style={{
              fontSize: '22px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#94a3b8',
              textTransform: 'uppercase',
            }}
          >
            GRACE TECHNOLOGIES • UK &amp; INDIA
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '60px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#ffffff',
            }}
          >
            AI, Custom Software &amp; Digital Growth
          </div>
          <div
            style={{
              fontSize: '28px',
              lineHeight: 1.4,
              color: '#cbd5e1',
            }}
          >
            Enterprise engineering, automation &amp; merchant solutions for growing businesses.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '16px 32px',
              borderRadius: '999px',
              background: '#38bdf8',
              color: '#030712',
              fontSize: '24px',
              fontWeight: 700,
            }}
          >
            Schedule a Consultation →
          </div>
          <span style={{ fontSize: '22px', color: '#94a3b8' }}>
            gracetechnologies.uk
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
