function FloralBackground({ palette }) {
  return (
    <svg className="floral-background" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="wedding-florals" width="168" height="168" patternUnits="userSpaceOnUse">
          <g opacity=".22" transform="translate(28 30)">
            <path d="M0 3c8 8 9 17 0 26M8 13c9-2 15 0 20 7M2 23c-8-2-14 0-19 7" fill="none" stroke={palette.olive} strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="23" cy="20" rx="3.6" ry="7" transform="rotate(-45 23 20)" fill={palette.olive} />
            <ellipse cx="-14" cy="31" rx="3.4" ry="6.5" transform="rotate(48 -14 31)" fill={palette.olive} />
            <g transform="translate(0 2)">
              <ellipse cy="-9" rx="4.6" ry="7" fill={palette.pink} />
              <ellipse cx="9" rx="4.6" ry="7" transform="rotate(90 9 0)" fill={palette.yellow} />
              <ellipse cy="9" rx="4.6" ry="7" fill={palette.pink} />
              <ellipse cx="-9" rx="4.6" ry="7" transform="rotate(90 -9 0)" fill={palette.burgundy} />
              <circle r="3.2" fill={palette.yellow} />
            </g>
          </g>
          <g opacity=".14" transform="translate(112 116) scale(.74)">
            <path d="M0 3c8 8 9 17 0 26M8 13c9-2 15 0 20 7M2 23c-8-2-14 0-19 7" fill="none" stroke={palette.olive} strokeWidth="1.5" strokeLinecap="round" />
            <ellipse cx="23" cy="20" rx="3.6" ry="7" transform="rotate(-45 23 20)" fill={palette.olive} />
            <ellipse cx="-14" cy="31" rx="3.4" ry="6.5" transform="rotate(48 -14 31)" fill={palette.olive} />
            <g transform="translate(0 2)">
              <ellipse cy="-9" rx="4.6" ry="7" fill={palette.pink} />
              <ellipse cx="9" rx="4.6" ry="7" transform="rotate(90 9 0)" fill={palette.yellow} />
              <ellipse cy="9" rx="4.6" ry="7" fill={palette.pink} />
              <ellipse cx="-9" rx="4.6" ry="7" transform="rotate(90 -9 0)" fill={palette.burgundy} />
              <circle r="3.2" fill={palette.yellow} />
            </g>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wedding-florals)" />
    </svg>
  )
}

export default FloralBackground
