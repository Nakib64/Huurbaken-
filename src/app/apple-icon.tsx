import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

/**
 * Apple Touch Icon for iOS Safari / home screen pinned bookmarks.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(145deg, #2B57E8 0%, #1E42C2 100%)',
          borderRadius: '40px',
          border: '2px solid rgba(255, 255, 255, 0.18)',
        }}
      >
        <svg width="116" height="116" viewBox="0 0 32 32" fill="none">
          <path
            d="M4.5 26.75V13.25L15 5.75L25.5 13.25V26.75H18.25V18H11.75V26.75H4.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25.25" cy="7.25" r="4.2" fill="#244EDB" />
          <circle cx="25.25" cy="7.25" r="3.15" fill="#E85D3F" />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
