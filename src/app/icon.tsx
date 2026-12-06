import { ImageResponse } from 'next/og';

export const size = {
  width: 64,
  height: 64,
};

export const contentType = 'image/png';

/**
 * Dynamically generated crisp PNG favicon aligned with the Cobalt + Coral brand emblem.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#254EDB',
          borderRadius: '16px',
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
        }}
      >
        <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
          <path
            d="M4.5 26.75V13.25L15 5.75L25.5 13.25V26.75H18.25V18H11.75V26.75H4.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25.25" cy="7.25" r="4.1" fill="#254EDB" />
          <circle cx="25.25" cy="7.25" r="3.1" fill="#E85D3F" />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
