import { ImageResponse } from 'next/og';

export const alt = 'VoiceMath · Do math out loud';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const bars = [0.35, 0.6, 0.9, 0.7, 1, 0.75, 0.5, 0.85, 0.4];
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '80px',
          background:
            'radial-gradient(circle at 15% 10%, #3b2a7a 0%, transparent 55%), radial-gradient(circle at 95% 10%, #12505a 0%, transparent 50%), #121119',
          color: '#f4f3fa',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 640 }}>
          <div style={{ fontSize: 34, color: '#a99bff', letterSpacing: 2 }}>VOICEMATH</div>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02, marginTop: 20 }}>Do math out loud.</div>
          <div style={{ fontSize: 32, color: '#b9b6c9', marginTop: 28 }}>
            Hear a question. Say the answer. Beat your best.
          </div>
        </div>
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            background: 'radial-gradient(circle at 30% 25%, #9be8f0, #7c5cff 55%, #3b2a7a)',
          }}
        >
          {bars.map((h, i) => (
            <div key={i} style={{ width: 9, height: Math.round(h * 110), borderRadius: 9, background: 'white' }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
