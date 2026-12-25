import type { ExpertiseItem } from "@/lib/content/expertise"

export function Signature({ className, entered }: { className: string; entered: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 270 88" className={className} data-entered={entered}
      fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-7 130 40)">
        <path pathLength="1" d="M6 52C15 41 42 13 42 17C42 20 3 59 11 54C24 45 47 17 49 19C50 20 33 55 42 50C59 41 78 8 91 5Q84 8 77 16M54 46L73 34Q58 49 80 37L100 20Q69 50 89 39L99 34Q88 45 106 35L111 33L105 40Q120 29 119 34C115 47 130 34 133 38M75 28l2 -1M99 29l2 -1M72 32l34 -4" />
        <path pathLength="1" d="M174 14C188 5 174 4 160 9C140 16 137 23 151 28C188 43 136 46 133 39M161 40C177 27 203 0 190 11Q178 22 170 39Q189 25 184 35C181 41 191 35 197 32Q201 29 193 32C181 40 198 36 201 31Q193 43 211 31L209 36Q216 29 220 32L226 31L221 37L233 30L231 35Q243 26 240 34Q239 39 250 32Q256 28 249 31C236 39 252 36 255 31Q251 39 266 33" />
        <path pathLength="1" d="M76 79Q129 64 216 61Q151 61 100 73" />
      </g>
    </svg>
  )
}

function Mac() {
  return (
    <>
      <g strokeWidth="1.1">
        <path d="M31 40l29 -8M7 57l48 -13M25 58l15 -4M2 99l41 -13M16 80l32 -10M26 82l7 -2M41 97l21 -6M56 67l-11 3" />
        <path d="M54 114l43 -13m-36 16 45 -14m-35 13 63 -18m-52 19 55 -17m-51 20 48 -14m-41 13 35 -10m-20 13 53 -13m-47 15 49 -13m-33 14 41 -12m-26 12 39 -12" />
      </g>
      <g strokeWidth="1.9">
        <path fill="var(--background)" d="M87 21Q91 17 100 17L155 14Q164 14 165 22L175 85Q177 93 170 94L119 107Q110 110 104 107L83 102Q78 101 77 94L69 53Q67 47 72 43L75 41L78 31Z" />
        <path fill="url(#frontend-shade)" d="M94 18Q87 20 90 32L103 99Q104 107 110 108L82 102Q78 101 77 95L69 52Q68 46 75 42L78 31Z" />
        <path d="M98 29Q97 23 104 23L152 21Q158 20 159 26L164 58Q165 62 160 63L111 69Q104 70 104 64Z" />
        <path fill="url(#frontend-shade)" d="M101 30Q101 26 105 26L151 23Q157 23 157 28L160 57Q161 60 155 61L110 66Z" />
        <path fill="var(--background)" d="M106 33Q106 28 112 28L150 25Q155 25 155 30L159 54Q160 59 154 59L117 64Q112 64 111 59Z" />
        <path d="M123 44q1 -4 2 -1m14 -2q1 -3 2 0M124 48q11 15 17 -3M140 79l22 -4 1 2 -22 4Z" />
        <path strokeWidth="2.6" d="M81 83l15 3m-14 1 15 3m-14 1 14 3m-13 1 14 3" />
        <path d="M90 33l12 66q1 7 9 6l60 -14M78 98l25 6M112 107l2 5 50 -12 1 -5" strokeWidth="1" />
        <path fill="var(--background)" d="M112 106l58 -15q4 -1 7 1l25 12 -1 5 -61 17 -27 -14Z" />
        <path d="M113 106l27 14 62 -16m-62 16v5" />
        <path fill="url(#frontend-shade)" d="M114 108l25 13v4l-25 -13Z" />
      </g>
      <g transform="matrix(1 -.26 1 .5 119 105)" strokeWidth="1.2">
        {Array.from({ length: 32 }, (_, i) => (
          <path key={i} transform={`translate(${i % 8 * 7 + (i % 3) * 0.35} ${Math.floor(i / 8) * 5.5})`}
            d="M0 0l5.3 -.2 .2 3.8 -5 .3Z" />
        ))}
        <path d="M8 22h31v3H8Z" />
      </g>
      <path stroke="#ef5b37" strokeWidth="2.2" d="M170 13l8 -9m-5 13 13 -6m-9 11 7 -1" />
    </>
  )
}

function Windows() {
  return (
    <g transform="rotate(-7 102 65)">
      <path d="M29 112l92 -7 -12 10 52 -1 -69 8 12 -8 -68 4Z" fill="url(#design-shade)" stroke="none" />
      {[0, 1, 2].map((index) => (
        <g key={index} transform={`translate(${31 + 17 * index} ${10 + 14 * index})`}>
          <path fill="url(#design-shade)" d="M-4 4Q-6 5 -6 10L-5 59Q-5 69 2 69L94 69L101 63 3 2Z" />
          <path fill="var(--background)" d="M1 5Q1 -1 7 0L96 1Q102 0 102 6L101 60Q101 65 95 65L6 64Q0 64 1 57Z" />
          <path d="M2 13L101 14M9 7h1m5 0h1m5 0h1M77 8l17 -1" />
        </g>
      ))}
      <path fill="url(#design-shade)" d="M74 60l28 1 -1 31 -27 -1Z" />
      <path d="M75 86l9 -11 5 5 5 -7 7 11M111 63l43 -1m-43 5 29 1m-29 5 39 -1M114 81l31 -1q9 6 0 11l-31 1q-7 -6 0 -11Z" />
      <path fill="var(--background)" strokeWidth="2.3" d="M137 83l37 16 -15 3 8 15 -7 3 -8 -15 -10 10Z" />
      <path d="M139 87l5 23 4 -6Z" fill="url(#design-shade)" />
      <path stroke="#ef5b37" strokeWidth="2.2" d="M148 30l8 -12m-2 16 14 -6m-11 11 9 1" />
    </g>
  )
}

function Documents() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${32 + i * 19} ${28 - i * 8}) rotate(${i * 9 - 16} 37 44)`}>
          <path d="M0 3l52 -1 19 18 1 69 -72 1Z" fill="url(#ai-shade)" />
          <path d="M3 0l51 -1 20 19 -1 68 -70 1Z" fill="var(--background)" />
          <path d="M54 0l-1 19 20 -1Z" fill="url(#ai-shade)" />
          <path d="M13 16l26 -1M13 21h19M14 32l50 -1M14 39l47 -1m-48 8 45 -1m-44 8 24 -1M14 64l24 1 -1 12 -23 -1Z" />
        </g>
      ))}
      <g transform="translate(137 82) rotate(10)">
        <path fill="url(#ai-shade)" d="M-34 4a32 32 0 1 0 64 0a32 32 0 1 0 -64 0Z" />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 36})`} fill="var(--background)" d="M-10 -29L-6 -30 -5 -37 5 -37 6 -30 10 -29 0 0Z" />
        ))}
        <circle r="29.8" stroke="none" fill="var(--background)" />
        <circle r="21" fill="url(#ai-shade)" />
        <circle r="13" fill="var(--background)" />
        <path d="M-7 0l5 6 10 -13" strokeWidth="2.6" />
      </g>
      <path d="M164 13q0 14 -12 16 12 1 13 14 1 -13 12 -15 -11 -1 -13 -15ZM180 36q0 7 -6 8 6 0 7 7 0 -6 6 -8 -6 0 -7 -7Z" stroke="#ef5b37" />
    </>
  )
}

function Research() {
  return (
    <>
      <path d="M21 105L142 86 149 94 40 116Z" fill="url(#research-shade)" />
      <path d="M23 33L131 21 145 91 37 109Z" fill="var(--background)" />
      <path d="M33 43l30 -4M35 48l17 -2M46 97l-4 -18 9 -1 4 18Zm14 -2 -6 -27 9 -2 6 27Zm14 -3 -4 -22 9 -1 4 22Z" fill="url(#research-shade)" />
      <path d="M133 77l11 -9 42 36q3 8 -9 13Z" fill="url(#research-shade)" strokeWidth="2.4" />
      <path d="M140 78l5 -5 39 33 -4 5ZM144 84l9 -8" fill="var(--background)" />
      <circle cx="110" cy="53" r="40" fill="url(#research-shade)" />
      <circle cx="114" cy="50" r="40" fill="var(--background)" strokeWidth="2.2" />
      <circle cx="114" cy="50" r="34" />
      <path d="M85 64l16 -16 12 8 21 -23m-12 2 13 -3 -2 12M85 46q4 -18 21 -23" strokeWidth="2" />
      <path d="M99 78l-2 -15 6 -6 4 23m7 2 -2 -18 8 -7 3 23m6 -3 -3 -26 7 -6 3 28" fill="url(#research-shade)" />
      <path d="M158 33l11 -9m-9 16 17 -3m-16 10 9 2" stroke="#ef5b37" strokeWidth="2.2" />
    </>
  )
}

const drawings = { frontend: Mac, design: Windows, ai: Documents, research: Research }

export function Illustration({ id }: { id: ExpertiseItem["id"] }) {
  const Drawing = drawings[id]
  return (
    <svg aria-hidden viewBox="0 0 208 132" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id={`${id}-shade`} patternUnits="userSpaceOnUse" width="9" height="9">
          <rect width="9" height="9" fill="var(--background)" stroke="none" />
          <path d="M-1 10L10 -1M-1 5L5 -1M4 10L10 4M0 1l7 7" strokeWidth=".65" />
        </pattern>
      </defs>
      <Drawing />
    </svg>
  )
}
