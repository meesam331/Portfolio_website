const visuals = {
  climate: (
    <>
      <circle cx="540" cy="120" r="73" fill="#d3ff8f" opacity=".14" />
      <path d="M75 310h540" stroke="#273344" />
      <path d="M106 260h482M106 210h482M106 160h482" stroke="#273344" />
      <path d="M135 278c54-21 72-18 113-64s65 8 110-27 68-34 105-76" fill="none" stroke="#d3ff8f" strokeWidth="4" />
      <path d="m446 111 17-3-7 16" fill="none" stroke="#d3ff8f" strokeWidth="3" />
      <rect x="113" y="338" width="147" height="42" rx="8" fill="#172333" stroke="#2b3a4b" />
      <rect x="275" y="338" width="147" height="42" rx="8" fill="#172333" stroke="#2b3a4b" />
      <rect x="437" y="338" width="147" height="42" rx="8" fill="#172333" stroke="#2b3a4b" />
      <circle cx="137" cy="359" r="6" fill="#d3ff8f" />
      <circle cx="299" cy="359" r="6" fill="#76d5ce" />
      <circle cx="461" cy="359" r="6" fill="#e2b77b" />
      <path d="M151 359h77M313 359h75M475 359h74" stroke="#9ba8b5" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  finance: (
    <>
      <rect x="132" y="95" width="252" height="285" rx="12" fill="#182436" stroke="#405061" />
      <path d="M166 139h154M166 161h115M166 222h184M166 244h164M166 266h181" stroke="#576779" strokeWidth="5" strokeLinecap="round" />
      <rect x="166" y="185" width="83" height="18" rx="4" fill="#d3ff8f" opacity=".83" />
      <rect x="409" y="159" width="209" height="85" rx="13" fill="#24334a" stroke="#435268" />
      <path d="M433 185h160M433 207h129" stroke="#aab5c2" strokeWidth="5" strokeLinecap="round" />
      <rect x="347" y="273" width="271" height="80" rx="13" fill="#31443c" stroke="#5a705f" />
      <path d="M373 298h208M373 321h155" stroke="#d3ff8f" strokeWidth="5" strokeLinecap="round" opacity=".85" />
      <circle cx="572" cy="115" r="33" fill="#d3ff8f" opacity=".17" />
      <path d="m558 115 10 10 20-23" fill="none" stroke="#d3ff8f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  sales: (
    <>
      <path d="M95 316h540M95 266h540M95 216h540M95 166h540" stroke="#273344" />
      <path d="M134 288 218 250 302 267 386 197 470 213 556 142 611 158" fill="none" stroke="#d3ff8f" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      {[["134", "288"], ["218", "250"], ["302", "267"], ["386", "197"], ["470", "213"], ["556", "142"], ["611", "158"]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="7" fill="#d3ff8f" stroke="#11202a" strokeWidth="4" />
      ))}
      <rect x="108" y="338" width="125" height="39" rx="7" fill="#1c2a38" />
      <rect x="246" y="338" width="125" height="39" rx="7" fill="#1c2a38" />
      <rect x="384" y="338" width="125" height="39" rx="7" fill="#1c2a38" />
      <rect x="523" y="338" width="92" height="39" rx="7" fill="#1c2a38" />
      <path d="M129 358h72M266 358h72M404 358h72M543 358h49" stroke="#738295" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  air: (
    <>
      <circle cx="352" cy="225" r="132" fill="none" stroke="#243445" strokeWidth="25" />
      <circle cx="352" cy="225" r="132" fill="none" stroke="#d3ff8f" strokeWidth="25" strokeDasharray="560 270" strokeLinecap="round" transform="rotate(-90 352 225)" />
      <circle cx="352" cy="225" r="93" fill="#172433" />
      <text x="352" y="220" textAnchor="middle" fill="#f3f5ef" fontSize="57" fontFamily="Arial, sans-serif" fontWeight="600">42</text>
      <text x="352" y="253" textAnchor="middle" fill="#8a9aaa" fontSize="13" fontFamily="Arial, sans-serif" letterSpacing="3">AQI INDEX</text>
      <rect x="82" y="140" width="123" height="54" rx="10" fill="#182737" stroke="#304254" />
      <rect x="499" y="123" width="133" height="54" rx="10" fill="#182737" stroke="#304254" />
      <rect x="487" y="300" width="153" height="54" rx="10" fill="#182737" stroke="#304254" />
      <circle cx="105" cy="167" r="6" fill="#d3ff8f" />
      <circle cx="523" cy="150" r="6" fill="#82d8c4" />
      <circle cx="511" cy="327" r="6" fill="#edb86f" />
      <path d="M120 167h63M538 150h70M526 327h84" stroke="#8795a2" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  stocks: (
    <>
      <path d="M87 322h555M87 267h555M87 212h555M87 157h555" stroke="#273344" />
      <path d="M136 283v-61M192 252v-92M248 272v-70M304 219v-107M360 232v-88M416 192v-104M472 210v-86M528 153V91M584 169v-78" stroke="#9aa7b4" strokeWidth="3" />
      <path d="M124 241h24v30h-24zM180 190h24v44h-24zM236 224h24v32h-24zM292 137h24v55h-24zM348 162h24v39h-24zM404 109h24v59h-24zM460 145h24v41h-24zM516 102h24v39h-24zM572 108h24v40h-24z" fill="#d3ff8f" />
      <path d="M124 337h486" stroke="#556477" strokeWidth="2" />
      <circle cx="570" cy="95" r="53" fill="#d3ff8f" opacity=".1" />
    </>
  ),
  employment: (
    <>
      <g transform="translate(128 103)">
        {Array.from({ length: 49 }, (_, index) => {
          const x = (index % 7) * 67;
          const y = Math.floor(index / 7) * 43;
          const shades = ["#243544", "#38504c", "#527264", "#78936b", "#d3ff8f"];
          const shade = shades[(index * 7 + Math.floor(index / 7) * 3) % shades.length];
          return <rect key={index} x={x} y={y} width="50" height="30" rx="5" fill={shade} opacity=".9" />;
        })}
      </g>
      <path d="M125 333h455" stroke="#526274" strokeWidth="2" />
      <path d="M127 353h10M194 353h10M261 353h10M328 353h10M395 353h10M462 353h10M529 353h10" stroke="#8795a2" strokeWidth="2" />
      <circle cx="567" cy="83" r="42" fill="#d3ff8f" opacity=".11" />
    </>
  ),
  cars: (
    <>
      <path d="M105 318h528" stroke="#364658" strokeWidth="2" />
      <rect x="137" y="245" width="60" height="73" rx="7" fill="#395047" />
      <rect x="232" y="209" width="60" height="109" rx="7" fill="#54705f" />
      <rect x="327" y="173" width="60" height="145" rx="7" fill="#78946a" />
      <rect x="422" y="139" width="60" height="179" rx="7" fill="#a4bd79" />
      <rect x="517" y="98" width="60" height="220" rx="7" fill="#d3ff8f" />
      <path d="m137 217 95-35 95-28 95-35 95-37 52-14" fill="none" stroke="#e2b77b" strokeWidth="3" strokeDasharray="7 8" />
      <circle cx="570" cy="72" r="50" fill="#d3ff8f" opacity=".12" />
    </>
  ),
  email: (
    <>
      <rect x="135" y="109" width="404" height="249" rx="17" fill="#182637" stroke="#405063" />
      <path d="m154 132 183 131 184-131" fill="none" stroke="#728294" strokeWidth="5" strokeLinejoin="round" />
      <path d="M154 331 273 230M520 331 400 230" fill="none" stroke="#465669" strokeWidth="4" />
      <rect x="412" y="254" width="177" height="69" rx="13" fill="#31443c" stroke="#61715c" />
      <circle cx="443" cy="288" r="13" fill="#d3ff8f" />
      <path d="m437 288 5 5 9-11" fill="none" stroke="#1b2b30" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M466 281h93M466 297h72" stroke="#adb9a7" strokeWidth="4" strokeLinecap="round" />
      <circle cx="609" cy="115" r="42" fill="#e2b77b" opacity=".12" />
    </>
  ),
  profile: (
    <>
      <circle cx="355" cy="210" r="128" fill="none" stroke="#2b3c4e" strokeWidth="1.5" />
      <circle cx="355" cy="210" r="91" fill="none" stroke="#384a5a" strokeWidth="1" strokeDasharray="3 8" />
      <circle cx="355" cy="210" r="58" fill="#182634" stroke="#526456" strokeWidth="1.5" />
      <text x="355" y="224" textAnchor="middle" fill="#d3ff8f" fontSize="45" fontFamily="Georgia, serif">MR</text>
      <circle cx="355" cy="81" r="9" fill="#d3ff8f" />
      <circle cx="481" cy="211" r="8" fill="#7bd3ca" />
      <circle cx="229" cy="211" r="7" fill="#e2b77b" />
      <circle cx="355" cy="339" r="7" fill="#9ea8d5" />
      <path d="M355 92v18M472 211h-17M355 328v-18M238 211h17" stroke="#7d8b91" strokeWidth="2" />
      <rect x="89" y="103" width="125" height="45" rx="9" fill="#192735" stroke="#344456" />
      <rect x="497" y="113" width="123" height="45" rx="9" fill="#192735" stroke="#344456" />
      <rect x="476" y="282" width="145" height="45" rx="9" fill="#192735" stroke="#344456" />
      <path d="M107 126h87M515 136h84M494 305h105" stroke="#aab4bb" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  workflow: (
    <>
      <path d="M140 230h482" stroke="#3b4e5e" strokeWidth="2" strokeDasharray="6 8" />
      <rect x="100" y="165" width="145" height="130" rx="15" fill="#1b2a38" stroke="#526357" />
      <rect x="310" y="165" width="145" height="130" rx="15" fill="#1b2a38" stroke="#526357" />
      <rect x="520" y="165" width="145" height="130" rx="15" fill="#1b2a38" stroke="#526357" />
      <circle cx="172" cy="211" r="18" fill="#d3ff8f" opacity=".85" />
      <path d="M158 253h28M158 266h51" stroke="#82919d" strokeWidth="4" strokeLinecap="round" />
      <path d="M351 192v38M333 211h36" stroke="#a7b3bd" strokeWidth="6" strokeLinecap="round" />
      <path d="M338 253h75M338 266h47" stroke="#82919d" strokeWidth="4" strokeLinecap="round" />
      <path d="m566 217 16 15 31-37" fill="none" stroke="#d3ff8f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M558 253h70M558 266h44" stroke="#82919d" strokeWidth="4" strokeLinecap="round" />
      <circle cx="565" cy="95" r="45" fill="#d3ff8f" opacity=".1" />
    </>
  ),
};

const visualLabels = {
  climate: "Climate data and emissions forecast",
  finance: "Financial report question-answering assistant",
  sales: "Sales prediction model",
  air: "Air quality index dashboard",
  stocks: "Stock price prediction chart",
  employment: "Pakistan unemployment data visualization",
  cars: "Car price regression model",
  email: "Email spam classification model",
  profile: "Data science and AI network illustration",
  workflow: "Machine learning workflow diagram",
};

export default function PortfolioArt({ scene, className = "" }) {
  return (
    <svg className={className} viewBox="0 0 720 430" role="img" aria-label={visualLabels[scene]} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`art-bg-${scene}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#111a24" />
          <stop offset="100%" stopColor="#202c39" />
        </linearGradient>
        <pattern id={`art-grid-${scene}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#293644" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="720" height="430" rx="4" fill={`url(#art-bg-${scene})`} />
      <rect width="720" height="430" fill={`url(#art-grid-${scene})`} opacity=".55" />
      <circle cx="588" cy="98" r="120" fill="#d3ff8f" opacity=".025" />
      {visuals[scene]}
      <path d="M0 405h720" stroke="#3a4855" opacity=".5" />
    </svg>
  );
}
