const letters = [
  ['M0 0H112V27H71V106H41V27H0Z', 0],
  ['M0 0H98V26H30V40H91V65H30V80H98V106H0Z', 130],
  ['M58 0H106V27H55Q30 27 30 53T55 79H106V106H55Q0 106 0 53T58 0Z', 245],
  ['M0 0H30V39H81V0H111V106H81V66H30V106H0Z', 368],
  ['M0 0H65Q108 0 108 38T65 76H30V106H0ZM30 25V51H63Q78 51 78 38T63 25Z', 542],
  ['M45 0H72L119 106H86L78 85H38L30 106H0ZM47 62H69L58 33Z', 644],
  [
    'M0 0H67Q112 0 112 36Q112 61 89 70L118 106H82L57 74H30V106H0ZM30 26V49H64Q81 49 81 37T64 26Z',
    775,
  ],
  ['M0 0H110V27H70V106H40V27H0Z', 901],
  [
    'M40 0H108V26H40Q29 26 29 34T40 42H74Q113 42 113 74T74 106H0V80H74Q85 80 85 72T74 64H40Q0 64 0 32T40 0Z',
    1022,
  ],
] as const

type Props = { variant?: 'full' | 'mark' | 'wordmark'; tone?: 'dark' | 'light' }
export function Logo({ variant = 'full', tone = 'dark' }: Props) {
  const viewBox =
    variant === 'mark'
      ? '55 0 1150 650'
      : variant === 'wordmark'
        ? '0 728 1210 130'
        : '0 0 1210 857'
  const fill = tone === 'light' ? 'white' : '#0a0a0a'
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label="AJ Tech Parts"
      xmlns="http://www.w3.org/2000/svg"
      className="brand-mark"
    >
      {variant !== 'wordmark' && (
        <g fill={fill}>
          <path
            className="logo-stroke"
            pathLength="1"
            d="M60 630 502 51Q538 0 591 0Q646 0 682 49L923 374H721L591 191 258 630Z"
          />
          <path
            className="logo-stroke"
            pathLength="1"
            d="M1045 1H1198V388C1198 530 1061 630 909 630H580L738 423H960Q1045 423 1045 344Z"
          />
          <path
            className="logo-slant"
            fill="var(--color-logo-red, #f00000)"
            d="M319 630 476 423H684L527 630Z"
          />
        </g>
      )}
      {variant === 'full' && (
        <path
          className="logo-line"
          fill="var(--color-logo-red, #f00000)"
          d="M0 666H1210V704H0Z"
        />
      )}
      {variant !== 'mark' && (
        <g
          className="logo-type"
          fill={fill}
          fillRule="evenodd"
          transform="translate(3 738) scale(1.061 1.06)"
        >
          {letters.map(([d, x]) => (
            <path key={x} d={d} transform={`translate(${x} 0)`} />
          ))}
        </g>
      )}
    </svg>
  )
}
export function AdminIcon() {
  return (
    <div style={{ width: 32 }}>
      <Logo variant="mark" tone="light" />
    </div>
  )
}
export function AdminLogo() {
  return (
    <div style={{ width: 145 }}>
      <Logo tone="light" />
    </div>
  )
}
