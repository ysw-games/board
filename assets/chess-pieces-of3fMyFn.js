var e=`style="fill:none;stroke:var(--pd)"`,t=`style="fill:var(--pd);stroke:none"`,n=`M18.5 81H81.5V89H18.5Z`,r={p:`<path d="M24 81H76V89H24Z"/>
    <path d="M27.5 81C29 69 36 59.5 43.5 52.5A13.5 13.5 0 1 1 56.5 52.5C64 59.5 71 69 72.5 81Z"/>`,r:`<path d="${n}"/>
    <path d="M23 81L28 75V45H72V75L77 81Z"/>
    <path d="M22 45V17H33V26H43.5V17H56.5V26H67V17H78V45Z"/>
    <path d="M28 75H72M25 38.5H75" ${e} stroke-width="2.4"/>`,n:`<path d="${n}"/>
    <path d="M28 81C27.4 71 31.3 64 40.1 59.5C34.6 60.5 28.5 61.5 24.1 61.5C19.2 61.5 15.3 59 15.3 55C14.3 52 13.7 49.5 15.3 46.5C18.1 41 25.2 33 32.4 27.5C35.7 25 39 23 41.8 21.5L45 11.5L51.6 18.5C53.9 17.5 56.6 17.5 59.4 18.5C73.1 23.5 83.6 40 81.3 60C80.3 68 77.5 74 75.8 81Z"/>
    <path d="M62.1 25C72.5 31 77.5 45 75.8 62M40.1 59.5C45.6 56 48.4 51 48.4 45.5M16.4 55.5C19.2 56 21.9 56 24.7 55.2" ${e} stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="36.8" cy="34" rx="3.4" ry="2.5" transform="rotate(-30 36.8 34)" ${t}/>
    <circle cx="20.8" cy="49" r="2" ${t}/>`,b:`<path d="${n}"/>
    <path d="M27 81C33 74 38.5 68 40 63H60C61.5 68 67 74 73 81Z"/>
    <path d="M31 63V56.5H69V63Z"/>
    <circle cx="50" cy="11" r="5.5"/>
    <path d="M50 15C38 22 28 33 28 43C28 51 36 56.5 50 56.5S72 51 72 43C72 33 62 22 50 15Z"/>
    <path d="M61.5 29.5L44 47" ${e} stroke-width="6.5" stroke-linecap="round"/>`,q:`<path d="${n}"/>
    <path d="M26 81C30 72 35.5 63 37.5 57L16 28L34 42L32 19L44.5 38L50 14.5L55.5 38L68 19L66 42L84 28L62.5 57C64.5 63 70 72 74 81Z"/>
    <circle cx="16" cy="28" r="5"/><circle cx="32" cy="19" r="5"/><circle cx="50" cy="14.5" r="5"/>
    <circle cx="68" cy="19" r="5"/><circle cx="84" cy="28" r="5"/>
    <path d="M37.5 57Q50 53 62.5 57M34 73H66" ${e} stroke-width="2.4" stroke-linecap="round"/>`,k:`<path d="${n}"/>
    <path d="M26 81C30 72 35.5 63 38 56C30 50 22 40 21 31H79C78 40 70 50 62 56C64.5 63 70 72 74 81Z"/>
    <path d="M33 31C33 23 40.5 18.5 50 18.5S67 23 67 31Z"/>
    <path d="M46.8 19.5V13.5H41V7.5H46.8V2.5H53.2V7.5H59V13.5H53.2V19.5Z"/>
    <path d="M38 56H62M24.5 37H75.5M34 73H66" ${e} stroke-width="2.4" stroke-linecap="round"/>`},i=`<defs>${Object.entries(r).map(([e,t])=>`<symbol id="cp-${e}" viewBox="0 0 100 100"><g stroke-linejoin="round">${t}</g></symbol>`).join(``)}</defs>`;function a(e,t,n,r){return`<use class="cp ${e===e.toUpperCase()?`cp-w`:`cp-b`}" href="#cp-${e.toLowerCase()}" x="${t}" y="${n}" width="${r}" height="${r}" pointer-events="none"/>`}function o(e,t,n,r){return a(e,t-r/2,n-r/2,r)}export{o as n,a as r,i as t};