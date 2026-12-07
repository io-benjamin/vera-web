import { ImageResponse } from 'next/og';

export const alt = 'Vera: local SEO and practical AI for small business, Chester & Richmond, VA';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Shared social card. Uses system fonts so it renders without network access at build time.
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#efebdf', color: '#12301f', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: 2 }}>VERA</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 0.95, textTransform: 'uppercase' }}>Someone nearby is</div>
          <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 0.95, textTransform: 'uppercase', color: '#1f7a4a' }}>searching for you.</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28 }}>
          <span>Local SEO and practical AI · no ads</span>
          <span>Chester &amp; Richmond, VA</span>
        </div>
      </div>
    ),
    size,
  );
}
