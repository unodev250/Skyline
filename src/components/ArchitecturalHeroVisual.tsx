/**
 * Charming, warm storybook-meets-architectural vector illustration of a cozy modern
 * home set beneath a gentle twilight skyline with rounded clouds, crescent moon,
 * twinkling stars, lush garden bushes, stone walkway, and golden window glow.
 */
export function ArchitecturalHeroVisual() {
  return (
    <div className="relative h-full min-h-[390px] lg:min-h-[510px] w-full overflow-hidden rounded-xl bg-[#101C33] border border-[#223252] shadow-sm">
      <svg
        viewBox="0 0 640 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMax slice"
        role="img"
        aria-label="Cute warm illustration of a cozy modern home under a twilight city skyline with clouds, crescent moon, twinkling stars, trees, and golden lit windows"
      >
        <defs>
          <linearGradient id="cuteSky" x1="320" y1="0" x2="320" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#142240" />
            <stop offset="50%" stopColor="#22355C" />
            <stop offset="82%" stopColor="#3B486E" />
            <stop offset="100%" stopColor="#6E5A5E" />
          </linearGradient>
          <radialGradient id="horizonGlow" cx="0.52" cy="0.72" r="0.55">
            <stop offset="0%" stopColor="#F5CF87" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#D99B58" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#142240" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#FCE7B2" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FCE7B2" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cozyGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE9AE" />
            <stop offset="100%" stopColor="#E6AE55" />
          </linearGradient>
          <linearGradient id="softGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCE1A2" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#D49A48" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient id="creamWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFBF4" />
            <stop offset="100%" stopColor="#EDE4D5" />
          </linearGradient>
          <linearGradient id="navyWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26385B" />
            <stop offset="100%" stopColor="#182540" />
          </linearGradient>
          <linearGradient id="lawnGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E5A54" />
            <stop offset="100%" stopColor="#1C3A39" />
          </linearGradient>
          <linearGradient id="frontHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#274E4A" />
            <stop offset="100%" stopColor="#162F30" />
          </linearGradient>
          <linearGradient id="woodDoor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C48148" />
            <stop offset="100%" stopColor="#905528" />
          </linearGradient>
          <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFE5D4" />
            <stop offset="100%" stopColor="#D4C4AA" />
          </linearGradient>
        </defs>

        {/* Warm twilight sky */}
        <rect width="640" height="440" fill="url(#cuteSky)" />
        <rect width="640" height="440" fill="url(#horizonGlow)" />

        {/* Soft glowing crescent moon */}
        <circle cx="518" cy="86" r="54" fill="url(#moonGlow)" />
        <path
          d="M526 56C508.5 56 494.5 70 494.5 87.5C494.5 105 508.5 119 526 119C534.5 119 542.2 115.6 547.8 110.2C534.6 110.4 523.8 99.6 523.8 86.2C523.8 73.2 534 62.6 546.8 62.2C541.2 58.3 533.9 56 526 56Z"
          fill="#FDE7AC"
        />

        {/* Cute twinkling four-point stars & sparkles */}
        <g fill="#FDE9B6">
          <path d="M98 72L101 80L109 83L101 86L98 94L95 86L87 83L95 80L98 72Z" opacity="0.88" />
          <path d="M430 62L432 68L438 70L432 72L430 78L428 72L422 70L428 68L430 62Z" opacity="0.78" />
          <path d="M276 54L278.5 61L285.5 63.5L278.5 66L276 73L273.5 66L266.5 63.5L273.5 61L276 54Z" opacity="0.82" />
          <circle cx="174" cy="60" r="2.6" opacity="0.75" />
          <circle cx="358" cy="82" r="2.4" opacity="0.7" />
          <circle cx="574" cy="144" r="2.8" opacity="0.78" />
          <circle cx="62" cy="138" r="2.2" opacity="0.65" />
          <circle cx="468" cy="126" r="2" opacity="0.65" />
          <circle cx="232" cy="108" r="2" opacity="0.6" />
        </g>

        {/* Soft puffy rounded clouds */}
        <g fill="#F8EEDC" fillOpacity="0.16">
          <rect x="44" y="108" width="96" height="22" rx="11" />
          <circle cx="72" cy="108" r="16" />
          <circle cx="96" cy="102" r="20" />
          <circle cx="118" cy="110" r="13" />
        </g>
        <g fill="#F8EEDC" fillOpacity="0.13">
          <rect x="342" y="112" width="110" height="22" rx="11" />
          <circle cx="370" cy="112" r="16" />
          <circle cx="398" cy="104" r="22" />
          <circle cx="426" cy="112" r="14" />
        </g>
        <g fill="#F8EEDC" fillOpacity="0.11">
          <rect x="488" y="176" width="82" height="18" rx="9" />
          <circle cx="514" cy="176" r="13" />
          <circle cx="536" cy="170" r="16" />
        </g>

        {/* Cute rounded distant skyline towers */}
        <g>
          {/* Left cozy high-rise */}
          <rect x="52" y="218" width="60" height="178" rx="12" fill="#203152" />
          <rect x="64" y="236" width="12" height="10" rx="3" fill="url(#softGlow)" />
          <rect x="86" y="236" width="12" height="10" rx="3" fill="url(#softGlow)" opacity="0.45" />
          <rect x="64" y="260" width="12" height="10" rx="3" fill="url(#softGlow)" opacity="0.5" />
          <rect x="86" y="260" width="12" height="10" rx="3" fill="url(#softGlow)" />
          <rect x="64" y="284" width="12" height="10" rx="3" fill="url(#softGlow)" />
          <rect x="86" y="284" width="12" height="10" rx="3" fill="url(#softGlow)" opacity="0.65" />

          {/* Tall cute spire tower */}
          <rect x="122" y="152" width="68" height="244" rx="14" fill="#1B2A48" />
          <path d="M136 152C136 138 145 128 156 128C167 128 176 138 176 152H136Z" fill="#263B63" />
          <line x1="156" y1="128" x2="156" y2="108" stroke="#E8C27A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="156" cy="106" r="4" fill="#FDE7AC" />
          <rect x="136" y="174" width="14" height="11" rx="3.5" fill="url(#softGlow)" />
          <rect x="160" y="174" width="14" height="11" rx="3.5" fill="url(#softGlow)" opacity="0.45" />
          <rect x="136" y="198" width="14" height="11" rx="3.5" fill="url(#softGlow)" opacity="0.55" />
          <rect x="160" y="198" width="14" height="11" rx="3.5" fill="url(#softGlow)" />
          <rect x="136" y="222" width="38" height="10" rx="4" fill="url(#softGlow)" opacity="0.6" />
          <rect x="136" y="246" width="14" height="11" rx="3.5" fill="url(#softGlow)" />
          <rect x="160" y="246" width="14" height="11" rx="3.5" fill="url(#softGlow)" opacity="0.5" />

          {/* Mid rounded tower */}
          <rect x="200" y="196" width="60" height="200" rx="12" fill="#24375C" />
          <rect x="214" y="216" width="10" height="10" rx="3" fill="url(#softGlow)" />
          <rect x="234" y="216" width="10" height="10" rx="3" fill="url(#softGlow)" opacity="0.5" />
          <rect x="214" y="240" width="30" height="9" rx="3.5" fill="url(#softGlow)" opacity="0.65" />

          {/* Distant right tower */}
          <rect x="478" y="226" width="54" height="170" rx="12" fill="#1F3050" />
          <rect x="492" y="244" width="10" height="10" rx="3" fill="url(#softGlow)" opacity="0.7" />
          <rect x="510" y="244" width="10" height="10" rx="3" fill="url(#softGlow)" opacity="0.45" />
          <rect x="492" y="268" width="10" height="10" rx="3" fill="url(#softGlow)" opacity="0.55" />
          <rect x="510" y="268" width="10" height="10" rx="3" fill="url(#softGlow)" />
        </g>

        {/* Rolling cozy hills */}
        <path d="M0 370C95 338 205 344 300 370C405 398 525 342 640 364V465H0V370Z" fill="url(#lawnGrad)" />
        <path d="M0 398C125 376 235 408 360 396C475 384 558 392 640 404V520H0V398Z" fill="url(#frontHill)" />

        {/* Charming rounded stone path leading up to the arched front door */}
        <path d="M318 390L366 390L408 468H276L318 390Z" fill="url(#pathGrad)" opacity="0.92" />
        <ellipse cx="342" cy="404" rx="16" ry="5" fill="#FFFBF4" opacity="0.55" />
        <ellipse cx="342" cy="422" rx="22" ry="6" fill="#FFFBF4" opacity="0.45" />
        <ellipse cx="342" cy="442" rx="28" ry="6.5" fill="#FFFBF4" opacity="0.35" />

        {/* Background cute round trees behind house */}
        <g>
          <rect x="190" y="348" width="8" height="38" rx="4" fill="#5A4234" />
          <circle cx="194" cy="336" r="30" fill="#2A5E58" />
          <circle cx="184" cy="326" r="14" fill="#3C7A72" opacity="0.55" />

          <rect x="526" y="346" width="9" height="40" rx="4.5" fill="#5A4234" />
          <circle cx="530" cy="332" r="33" fill="#26544F" />
          <circle cx="520" cy="320" r="15" fill="#3B7970" opacity="0.5" />
        </g>

        {/* Adorable Modern-Cozy Skyline Home */}
        <g>
          {/* Soft house ground shadow */}
          <ellipse cx="346" cy="396" rx="156" ry="12" fill="#0F2020" opacity="0.42" />

          {/* Lower cozy main volume */}
          <rect x="206" y="286" width="286" height="108" rx="14" fill="url(#creamWall)" />

          {/* Left cozy navy accent wing */}
          <rect x="206" y="286" width="102" height="108" rx="14" fill="url(#navyWall)" />
          {/* Warm glowing living room window */}
          <rect x="226" y="308" width="62" height="58" rx="10" fill="#182238" />
          <rect x="231" y="313" width="52" height="48" rx="7" fill="url(#cozyGlow)" />
          <line x1="257" y1="313" x2="257" y2="361" stroke="#243554" strokeWidth="3.5" />
          <line x1="231" y1="337" x2="283" y2="337" stroke="#243554" strokeWidth="3" />
          {/* Cute window box with tiny flowers */}
          <rect x="224" y="362" width="66" height="9" rx="4.5" fill="#8C5832" />
          <circle cx="236" cy="360" r="4.5" fill="#3E826E" />
          <circle cx="247" cy="358" r="5" fill="#E8A462" />
          <circle cx="258" cy="359" r="5.5" fill="#3E826E" />
          <circle cx="269" cy="358" r="4.8" fill="#F2CE7E" />
          <circle cx="279" cy="360" r="4" fill="#3E826E" />

          {/* Cozy arched front door */}
          <path d="M318 394V334C318 320.7 328.7 310 342 310C355.3 310 366 320.7 366 334V394H318Z" fill="#2A3954" />
          <path d="M324 394V336C324 326.1 332.1 318 342 318C351.9 318 360 326.1 360 336V394H324Z" fill="url(#woodDoor)" />
          {/* Little round arch window inside door */}
          <circle cx="342" cy="339" r="8" fill="url(#cozyGlow)" stroke="#754320" strokeWidth="2" />
          {/* Cute brass doorknob */}
          <circle cx="352" cy="363" r="3" fill="#FBE1A0" />

          {/* Adorable glowing porch lanterns */}
          <circle cx="309" cy="336" r="10" fill="#FFD982" opacity="0.28" />
          <rect x="306" y="332" width="6" height="9" rx="3" fill="#FFE6A3" />
          <circle cx="375" cy="336" r="10" fill="#FFD982" opacity="0.28" />
          <rect x="372" y="332" width="6" height="9" rx="3" fill="#FFE6A3" />

          {/* Right cozy lounge picture window */}
          <rect x="392" y="308" width="80" height="58" rx="10" fill="#182238" />
          <rect x="397" y="313" width="70" height="48" rx="7" fill="url(#cozyGlow)" />
          <line x1="432" y1="313" x2="432" y2="361" stroke="#243554" strokeWidth="3.5" />
          {/* Little warm curtains silhouette */}
          <path d="M397 313H411C409 327 404 338 397 346V313Z" fill="#B5753C" opacity="0.45" />
          <path d="M467 313H453C455 327 460 338 467 346V313Z" fill="#B5753C" opacity="0.45" />

          {/* Warm doorstep */}
          <rect x="312" y="388" width="60" height="8" rx="4" fill="#D9CEBC" />

          {/* Rounded cantilever slab with golden trim */}
          <rect x="194" y="274" width="310" height="18" rx="9" fill="#FFFBF4" />
          <rect x="198" y="286" width="302" height="5" rx="2.5" fill="#D1A356" />

          {/* Upper floor cozy suite */}
          <rect x="228" y="196" width="128" height="82" rx="12" fill="url(#navyWall)" />
          {/* Cute round porthole window on upper left */}
          <circle cx="282" cy="236" r="21" fill="#142038" />
          <circle cx="282" cy="236" r="16" fill="url(#cozyGlow)" />
          <line x1="282" y1="220" x2="282" y2="252" stroke="#223252" strokeWidth="2.6" />
          <line x1="266" y1="236" x2="298" y2="236" stroke="#223252" strokeWidth="2.6" />

          {/* Iconic modern white frame upper balcony (cute rounded version of the flyer house!) */}
          <rect x="336" y="182" width="160" height="96" rx="14" fill="url(#creamWall)" />
          <rect x="352" y="196" width="128" height="72" rx="10" fill="#1C2944" />
          <rect x="364" y="206" width="104" height="58" rx="8" fill="url(#cozyGlow)" />
          <line x1="416" y1="206" x2="416" y2="264" stroke="#1E2B46" strokeWidth="3.5" />
          {/* Subtle glass balcony railing */}
          <rect x="352" y="242" width="128" height="26" rx="6" fill="#DCEAF7" fillOpacity="0.24" stroke="#F8F3E8" strokeWidth="1.5" />

          {/* Sweet pitched roof accent & golden chimney */}
          <path
            d="M214 198L292 152L362 194"
            stroke="#D1A356"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="234" y="158" width="18" height="32" rx="4" fill="#D1A356" />
          {/* Cute puff of chimney smoke */}
          <circle cx="243" cy="144" r="6" fill="#FFF8E8" opacity="0.45" />
          <circle cx="252" cy="132" r="8" fill="#FFF8E8" opacity="0.32" />
          <circle cx="264" cy="122" r="6" fill="#FFF8E8" opacity="0.22" />
        </g>

        {/* Adorable rounded foreground bushes & tiny flowers */}
        <g>
          {/* Left fluffy bushes */}
          <circle cx="176" cy="390" r="22" fill="#2A5E56" />
          <circle cx="204" cy="392" r="18" fill="#3B7A6E" />
          <circle cx="164" cy="398" r="14" fill="#234F49" />
          {/* Tiny golden/cream blossoms */}
          <circle cx="174" cy="382" r="3.2" fill="#FDE6A6" />
          <circle cx="198" cy="385" r="2.8" fill="#F6B982" />
          <circle cx="212" cy="394" r="2.8" fill="#FFF5DF" />

          {/* Right fluffy bushes */}
          <circle cx="496" cy="392" r="21" fill="#2A5E56" />
          <circle cx="524" cy="388" r="24" fill="#3B7A6E" />
          <circle cx="478" cy="396" r="15" fill="#234F49" />
          {/* Tiny golden/cream blossoms */}
          <circle cx="494" cy="384" r="3" fill="#FDE6A6" />
          <circle cx="518" cy="378" r="3.2" fill="#F6B982" />
          <circle cx="534" cy="390" r="2.8" fill="#FFF5DF" />
        </g>

        {/* Tiny flying silhouettes of happy birds near sunset */}
        <g stroke="#FDE7AC" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.72">
          <path d="M96 164C100 159 104 159 106 164C108 159 112 159 116 164" />
          <path d="M126 150C129 146 132 146 134 150C136 146 139 146 142 150" />
        </g>

        {/* Grounded warm navy footer strip inside the card */}
        <rect x="0" y="452" width="640" height="68" fill="#0D1526" fillOpacity="0.92" />
        <line x1="0" y1="452" x2="640" y2="452" stroke="#D1A356" strokeOpacity="0.45" strokeWidth="1.5" />

        <text
          x="32"
          y="482"
          fill="#F5CF87"
          fontFamily="Outfit, sans-serif"
          fontSize="13.5"
          fontWeight="600"
          letterSpacing="1.8"
        >
          SKYLINE HOME LTD
        </text>
        <text
          x="32"
          y="502"
          fill="#DCE4F0"
          fontFamily="Public Sans, sans-serif"
          fontSize="11.5"
        >
          Your Property. Our Priority.
        </text>

        <text
          x="608"
          y="482"
          fill="#F5CF87"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="13"
          fontWeight="500"
          textAnchor="end"
        >
          0783444321
        </text>
        <text
          x="608"
          y="502"
          fill="#CBD5E1"
          fontFamily="Public Sans, sans-serif"
          fontSize="11"
          textAnchor="end"
        >
          Call Us Directly
        </text>
      </svg>
    </div>
  );
}
