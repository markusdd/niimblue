/**
 * Original botanical line ornaments drawn for niimblue.
 * These vectors are original artwork and may be used and adapted with this project.
 */

export type BotanicalOrnament = {
  id: string;
  name: string;
  keywords: string;
  viewBox: string;
  svg: string;
};

const plantKeywords: Record<string, string> = {
  "olive-sprig": "olive olives olive branch twig botanical olive zweig olivenzweig pflanze blatt",
  "lavender-stem": "lavender lavender stem botanical lavendel stiel blume pflanze",
  "rosemary-sprig": "rosemary rosmarin herb needle leaves sprig kräuter nadeln zweig",
  "citrus-branch": "citrus lemon orange fruit branch zitrus zitrone orange frucht zweig",
  "wildflower-spray": "wildflower meadow flowers floral spray wildblume wiese blumen blüten blumenstrauß",
  "floral-corner": "floral corner flowers ornament blumenecke blumen ecke ornament",
  "artisan-leaf": "leaf branch botanical artisan leaves blatt zweig botanisch blätter",
  "fern-frond": "fern frond botanical fiddlehead farn wedel pflanze",
  "eucalyptus-stem": "eucalyptus stem leaves eucalyptus eukalyptus blätter zweig",
  "berry-branch": "berry branch berries botanical beeren zweig beere",
  "poppy-stem": "poppy flower stem botanical mohn mohnblume stiel",
  "chamomile-sprig": "chamomile daisy flower wildflower kamille margerite blüte",
  "fern-corner": "fern corner botanical farn ecke wedel ornament",
  "asymmetric-side-spray": "asymmetric side sprig botanical floral seitenzweig blatt",
  "laurel-arc": "laurel branch leaves wreath lorbeer kranz blätter",
  "cosmos-stem": "cosmos flower stem wildflower kosmee blume stiel",
  "seedhead-grass": "seedhead grass botanical meadow samenstand gras wiese",
};

const ornament = (
  id: string,
  name: string,
  drawing: string,
  keywords = plantKeywords[id] ?? "botanical plant pflanze floral blume",
): BotanicalOrnament => ({
  id,
  name,
  keywords,
  viewBox: "0 0 124 160",
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 124 160" fill="none" stroke="#000" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>`,
});

const crop = (id: string, name: string, keywords: string, drawing: string) =>
  ornament(
    id,
    name,
    `<g stroke-width="2">${drawing}</g>`,
    `garden crop seed seeds plant botanical vegetable vegetables garten samen saatgut pflanze gemüse ${keywords}`,
  );

// Draw each blade from its stem node to its tip, with the controls perpendicular to the blade.
function leaf(x: number, y: number, tipX: number, tipY: number, width: number, vein = true): string {
  const dx = tipX - x;
  const dy = tipY - y;
  const length = Math.hypot(dx, dy);
  const point = (along: number, across: number) =>
    `${(x + dx * along - (dy * across) / length).toFixed(2)} ${(y + dy * along + (dx * across) / length).toFixed(2)}`;
  const outline = `M${x} ${y} C${point(0.28, width)} ${point(0.7, width * 0.8)} ${tipX} ${tipY}
    C${point(0.68, -width * 0.6)} ${point(0.3, -width * 0.72)} ${x} ${y}Z`;
  const midrib = vein ? `<path d="M${x} ${y} Q${point(0.35, width * 0.16)} ${point(0.76, 0)}" stroke-width="1"/>` : "";
  return `<path d="${outline}" fill="#fff"/>${midrib}`;
}

function blossom(x: number, y: number, radius: number, petals: number): string {
  const petal =
    petals === 8 ? "M0 0 C-.34 -.58 -.23 -1 0 -1 S.34 -.58 0 0Z" : "M0 0 C-.62 -.5 -.29 -1 0 -1 S.62 -.5 0 0Z";
  const ring = Array.from(
    { length: petals },
    (_, i) => `<path transform="rotate(${(i * 360) / petals})" d="${petal}"/>`,
  );
  return `<g transform="translate(${x} ${y}) scale(${radius})" fill="#fff" stroke-width="${1.45 / radius}">
    ${ring.join("")}<circle r=".24" fill="#000"/></g>`;
}

export const BOTANICAL_ORNAMENTS: BotanicalOrnament[] = [
  ornament(
    "olive-sprig",
    "Olive sprig",
    `
    <path d="M57 148Q56 135 58 123L60 112Q63 102 63 92L62 78Q61 68 57 58L49 43L42 34
     M60 112L70 105L79 101M62 78L72 67L79 62M49 43L58 35M58 123L47 112M63 92L55 86L47 82M57 58L43 54"/>
    ${leaf(42, 34, 22, 12, 7)}${leaf(58, 35, 81, 12, 7)}
    ${leaf(43, 54, 13, 39, 7)}${leaf(79, 62, 107, 39, 8)}
    ${leaf(47, 82, 16, 67, 8)}${leaf(79, 101, 111, 85, 8)}
    ${leaf(47, 112, 20, 94, 7)}
    <path d="M72 67L81 72M55 86L50 93M70 105L78 111"/>
    <ellipse cx="85" cy="74" rx="6" ry="4" fill="#fff"/>
    <ellipse cx="49" cy="97" rx="5" ry="6" fill="#fff"/>
    <ellipse cx="81" cy="115" rx="5" ry="6" fill="#fff"/>
  `,
  ),

  ornament(
    "lavender-stem",
    "Lavender stem",
    `
    <path d="M55 149Q58 139 59 130L59 115L60 98L61 79L64 61L67 45L70 29L71 22"/>
    ${leaf(59, 115, 31, 86, 6)}${leaf(59, 130, 88, 96, 6)}
    ${leaf(61, 79, 43, 57, 5)}${leaf(60, 98, 84, 71, 5)}
    ${leaf(64, 61, 51, 43, 6, false)}${leaf(64, 61, 81, 47, 6, false)}
    ${leaf(67, 45, 56, 28, 6, false)}${leaf(67, 45, 83, 31, 6, false)}
    ${leaf(70, 29, 60, 14, 5, false)}${leaf(70, 29, 84, 16, 5, false)}
    ${leaf(71, 22, 74, 5, 5, false)}
  `,
  ),

  ornament(
    "rosemary-sprig",
    "Rosemary sprig",
    `
    <g stroke-width="1.3"><path d="M52 148C62 115 57 62 70 17"/><path d="M58.073 111.094C45 96 32 74 27 51"/><path d="M59.682 89.753C79 80 94 59 100 40"/><path d="M59.78 88.38C58.24 83.91 52.52 78.46 49.63 76.36C52.14 81.45 56.90 86.69 59.78 88.38Z" fill="#fff"/><path d="M59.89 86.72C64.32 85.06 69.61 79.19 71.63 76.25C66.61 78.90 61.50 83.80 59.89 86.72Z" fill="#fff"/><path d="M60.59 77.26C58.70 72.32 52.33 66.00 49.16 63.52C52.11 69.20 57.45 75.22 60.59 77.26Z" fill="#fff"/><path d="M60.72 75.58C65.61 73.56 71.77 67.02 74.16 63.79C68.56 66.89 62.68 72.39 60.72 75.58Z" fill="#fff"/><path d="M61.55 65.99C60.22 61.61 54.80 56.23 52.04 54.17C54.31 59.16 58.78 64.32 61.55 65.99Z" fill="#fff"/><path d="M61.71 64.29C66.06 62.85 71.30 57.30 73.30 54.49C68.36 56.88 63.31 61.48 61.71 64.29Z" fill="#fff"/><path d="M62.76 54.65C61.79 50.56 56.95 45.62 54.44 43.74C56.26 48.39 60.21 53.14 62.76 54.65Z" fill="#fff"/><path d="M62.97 52.95C67.03 51.88 71.85 46.93 73.68 44.38C69.07 46.31 64.41 50.37 62.97 52.95Z" fill="#fff"/><path d="M64.31 43.32C62.99 38.50 57.44 32.14 54.61 29.61C56.89 35.20 61.47 41.22 64.31 43.32Z" fill="#fff"/><path d="M64.58 41.63C69.38 40.20 75.62 34.51 78.08 31.63C72.54 34.03 66.62 38.74 64.58 41.63Z" fill="#fff"/><path d="M66.32 32.10C65.12 27.07 59.69 20.18 56.89 17.41C59.04 23.29 63.50 29.76 66.32 32.10Z" fill="#fff"/><path d="M66.67 30.43C71.68 29.13 78.45 23.56 81.16 20.71C75.33 22.98 68.95 27.57 66.67 30.43Z" fill="#fff"/><path d="M68.52 22.44C68.02 18.14 63.74 12.40 61.45 10.12C62.74 15.11 66.15 20.53 68.52 22.44Z" fill="#fff"/><path d="M68.95 20.80C73.24 20.22 78.89 15.83 81.13 13.49C76.17 14.88 70.82 18.38 68.95 20.80Z" fill="#fff"/><path d="M47.28 96.92C43.78 94.59 36.78 93.90 33.61 94.02C38.14 96.26 44.34 97.33 47.28 96.92Z" fill="#fff"/><path d="M46.84 96.25C49.09 92.69 49.62 85.68 49.42 82.51C47.29 87.09 46.36 93.32 46.84 96.25Z" fill="#fff"/><path d="M42.23 88.86C38.36 86.17 30.49 84.80 26.91 84.61C31.94 87.30 38.89 88.98 42.23 88.86Z" fill="#fff"/><path d="M41.81 88.14C44.41 84.21 45.60 76.32 45.71 72.74C43.14 77.82 41.61 84.81 41.81 88.14Z" fill="#fff"/><path d="M37.57 80.28C34.52 77.56 27.89 76.08 24.84 75.84C28.88 78.57 34.69 80.34 37.57 80.28Z" fill="#fff"/><path d="M37.19 79.52C39.84 76.41 41.17 69.75 41.35 66.69C38.71 70.80 37.06 76.64 37.19 79.52Z" fill="#fff"/><path d="M33.45 71.27C30.92 68.49 25.02 66.80 22.24 66.46C25.67 69.28 30.81 71.24 33.45 71.27Z" fill="#fff"/><path d="M33.12 70.48C35.84 67.90 37.41 61.96 37.69 59.18C34.94 62.67 33.10 67.84 33.12 70.48Z" fill="#fff"/><path d="M29.98 61.94C27.01 58.62 20.04 55.83 16.77 54.99C20.81 58.52 26.87 61.44 29.98 61.94Z" fill="#fff"/><path d="M29.72 61.13C32.98 58.08 35.62 51.06 36.39 47.77C32.94 51.89 30.15 58.00 29.72 61.13Z" fill="#fff"/><path d="M27.47 53.07C24.64 49.42 17.67 45.92 14.37 44.75C18.29 48.71 24.31 52.26 27.47 53.07Z" fill="#fff"/><path d="M27.28 52.24C30.86 49.33 34.22 42.30 35.33 38.97C31.45 42.97 28.02 49.06 27.28 52.24Z" fill="#fff"/><path d="M75.78 78.30C77.51 74.46 77.05 67.44 76.41 64.33C74.94 69.16 74.89 75.46 75.78 78.30Z" fill="#fff"/><path d="M76.36 77.74C80.26 79.33 87.26 78.60 90.34 77.84C85.46 76.56 79.16 76.75 76.36 77.74Z" fill="#fff"/><path d="M82.28 71.48C83.54 66.94 82.26 59.06 81.26 55.62C80.37 61.25 81.06 68.37 82.28 71.48Z" fill="#fff"/><path d="M82.80 70.86C87.38 71.96 95.21 70.38 98.61 69.25C92.95 68.58 85.86 69.53 82.80 70.86Z" fill="#fff"/><path d="M88.02 64.02C88.94 60.04 87.07 53.51 85.81 50.71C85.36 55.57 86.58 61.52 88.02 64.02Z" fill="#fff"/><path d="M88.48 63.36C92.49 64.12 98.94 62.01 101.69 60.66C96.82 60.38 90.92 61.82 88.48 63.36Z" fill="#fff"/><path d="M92.95 56.14C93.57 52.44 91.24 46.75 89.79 44.36C89.69 48.81 91.34 54.05 92.95 56.14Z" fill="#fff"/><path d="M93.33 55.45C97.05 55.94 102.65 53.40 104.98 51.87C100.54 51.93 95.36 53.77 93.33 55.45Z" fill="#fff"/><path d="M96.96 48.06C96.95 43.60 93.59 36.89 91.70 34.09C92.38 39.42 94.96 45.62 96.96 48.06Z" fill="#fff"/><path d="M97.26 47.37C101.72 47.19 108.31 43.58 111.03 41.60C105.73 42.47 99.63 45.28 97.26 47.37Z" fill="#fff"/><path d="M99.63 41.14C99.14 36.55 95.07 29.90 92.88 27.17C94.12 32.60 97.37 38.79 99.63 41.14Z" fill="#fff"/><path d="M99.85 40.46C104.42 39.80 110.91 35.47 113.56 33.19C108.18 34.63 102.12 38.11 99.85 40.46Z" fill="#fff"/></g>
  `,
  ),

  ornament(
    "citrus-branch",
    "Citrus branch",
    `
    <path d="M38 148Q42 143 46 138C50 131 54 128 57 120C60 113 62 106 64 98C66 91 66 85 65 78C64 70 66 61 68 54C70 48 72 43 73 39C76 34 78 29 78 24"/><path d="M57 120Q49.5 119 42 116"/><path d="M42 116C40.49 106.01 26.45 98.21 15 101C19.99 111.09 34.07 117.55 42 116Z" fill="#fff"/><path d="M42 116Q27.15 107.75 18.51 102.95" stroke-width="1"/><path d="M65 78Q72.5 74 80 71"/><path d="M80 71C88.69 75.50 101.69 68.74 105 58C94.55 56.22 82.60 63.79 80 71Z" fill="#fff"/><path d="M80 71Q93.75 63.85 101.75 59.69" stroke-width="1"/><path d="M68 54Q62.0 47 56 44"/><path d="M56 44C57.66 34.34 47.26 23.94 36 24C37.47 34.53 48.32 43.68 56 44Z" fill="#fff"/><path d="M56 44Q45.00 33.00 38.60 26.60" stroke-width="1"/><path d="M73 39Q79.0 38 85 35"/><path d="M85 35C93.51 37.94 105.99 30.14 109 20C98.83 19.75 87.39 28.14 85 35Z" fill="#fff"/><path d="M85 35Q98.20 26.75 105.88 21.95" stroke-width="1"/><path d="M78 24C82.30 18.93 79.70 9.57 73 6C70.26 12.58 73.56 21.36 78 24Z" fill="#fff"/><path d="M78 24Q75.25 14.10 73.65 8.34" stroke-width="1"/><path d="M46 138Q52.0 138 58 135"/><path d="M58 135C65.38 135.90 73.18 127.58 73 119C65.00 120.52 58.15 129.13 58 135Z" fill="#fff"/><path d="M58 135Q66.25 126.20 71.05 121.08" stroke-width="1"/><path d="M64 98C72 96 78 98 83 105M65 78C57 67 48 59 38 58"/><path d="M83 105C88 108 98 107 103 117C108 128 103 136 100 138L98 142L94 139C83 139 77 130 77 120C77 114 80 110 81 108Z" fill="#fff"/><path d="M38 58C39 64 46 65 45 74C44 82 35 88 28 87L24 90L23 86C17 82 19 72 24 66C28 62 33 61 35 59Z" fill="#fff"/><path d="M79 105Q81 102 83 105Q86 103 88 106L83 109ZM34 58Q36 55 38 58Q41 55 42 58L38 62Z" fill="#fff" stroke-width="1.2"/><path d="M82 117C80 125 85 132 90 134M24 76C25 70 29 67 32 66" stroke-width="1"/>
  `,
  ),

  ornament(
    "wildflower-spray",
    "Wildflower spray",
    `
    <path d="M57 148L57 130Q56 117 54 108Q51 90 43 75Q35 60 23 47
     M57 130Q63 118 67 107L74 87Q81 64 84 30M54 108Q38 95 19 96M74 87Q94 77 103 61M43 75Q55 57 51 24"/>
    ${leaf(54, 108, 32, 115, 6)}${leaf(74, 87, 68, 61, 5)}
    ${leaf(43, 75, 18, 68, 6)}${leaf(67, 107, 99, 94, 7)}
    ${blossom(23, 47, 12, 5)}${blossom(84, 30, 15, 5)}${blossom(51, 24, 10, 5)}
    ${blossom(19, 96, 8, 5)}${blossom(103, 61, 9, 5)}
  `,
  ),

  ornament(
    "floral-corner",
    "Paired floral corner",
    `
    <path d="M12 146Q13 123 20 100Q27 77 42 57Q57 37 78 28
     M12 146Q43 145 65 134Q87 123 100 101M20 100Q42 95 52 79"/>
    ${leaf(20, 100, 10, 70, 7)}${leaf(42, 57, 39, 26, 8)}
    ${leaf(65, 134, 48, 110, 7)}${leaf(65, 134, 95, 140, 7)}
    ${leaf(78, 28, 106, 13, 6)}${leaf(78, 28, 100, 47, 7)}
    ${blossom(52, 79, 14, 5)}${blossom(100, 101, 15, 5)}
  `,
  ),

  ornament(
    "artisan-leaf",
    "Artisan leaf branch",
    `
    <path d="M16 148Q33 135 46 117Q59 99 68 78Q77 57 79 36"/>
    ${leaf(46, 117, 15, 79, 12)}${leaf(46, 117, 93, 106, 12)}
    ${leaf(68, 78, 39, 38, 12)}${leaf(68, 78, 111, 54, 12)}
    ${leaf(79, 36, 95, 7, 9)}
  `,
  ),

  ornament(
    "fern-frond",
    "Fern frond",
    `
    <path d="M21 150Q32 138 42 123L54 104L65 85L74 66L81 48L85 31"/>
    ${leaf(42, 123, 9, 105, 6, false)}${leaf(42, 123, 83, 119, 6, false)}
    ${leaf(54, 104, 19, 80, 7, false)}${leaf(54, 104, 99, 96, 7, false)}
    ${leaf(65, 85, 34, 57, 7, false)}${leaf(65, 85, 108, 74, 7, false)}
    ${leaf(74, 66, 50, 37, 6, false)}${leaf(74, 66, 111, 52, 6, false)}
    ${leaf(81, 48, 65, 21, 5, false)}${leaf(81, 48, 110, 32, 5, false)}
    ${leaf(85, 31, 77, 11, 4, false)}${leaf(85, 31, 106, 14, 4, false)}
    ${leaf(85, 31, 91, 5, 4, false)}
  `,
  ),

  ornament(
    "eucalyptus-stem",
    "Eucalyptus stem",
    `
    <path d="M51 148Q50 136 52 121L55 103L59 86L64 68L70 51L76 35L83 19
     M52 121L30 114M55 103L82 100M59 86L33 76M64 68L91 61M70 51L49 37"/>
    <g fill="#fff">
      <ellipse cx="25" cy="112" rx="15" ry="12"/>
      <ellipse cx="88" cy="99" rx="16" ry="13"/>
      <ellipse cx="29" cy="74" rx="16" ry="14"/>
      <ellipse cx="96" cy="59" rx="14" ry="12"/>
      <ellipse cx="46" cy="35" rx="12" ry="13"/>
      <ellipse cx="84" cy="18" rx="10" ry="11"/>
    </g>
    <path d="M40 116L25 112M72 101L88 99M44 80L29 74M83 64L96 59M56 43L46 35M80 28L84 18" stroke-width="1"/>
  `,
  ),

  ornament(
    "berry-branch",
    "Berry branch",
    `
    <path d="M23 148Q39 127 49 105Q59 83 66 61L74 36
     M49 105Q33 90 23 70M66 61Q47 52 39 34M74 36L67 17M74 36L90 18M74 36L103 40
     M49 105Q72 88 95 97M95 97L108 80M95 97L106 110M95 97L85 116"/>
    ${leaf(49, 105, 14, 114, 9)}${leaf(66, 61, 99, 57, 8)}
    ${leaf(39, 34, 13, 27, 7)}${leaf(39, 34, 43, 10, 7)}
    ${leaf(23, 70, 33, 49, 6)}
    <g fill="#fff">
      <circle cx="67" cy="17" r="9"/><circle cx="90" cy="18" r="8"/><circle cx="103" cy="40" r="8"/>
      <circle cx="108" cy="80" r="7"/><circle cx="106" cy="110" r="9"/><circle cx="85" cy="116" r="8"/>
    </g>
    <path d="M65 13h2M89 14h2M103 36h2M108 77h1M107 113h2M83 119h2"/>
  `,
  ),

  ornament(
    "poppy-stem",
    "Poppy stem",
    `
    <path d="M52 150Q57 136 58 118Q59 108 61 100Q65 78 73 58M58 118Q48 114 41 94M61 100Q74 96 85 81"/>
    <path d="M39 95C30 97 24 92 24 84C33 81 39 85 41 92C44 84 51 82 57 86C55 95 49 98 42 95C47 101 46 108 40 112C33 107 33 101 39 95Z" fill="#fff"/>
    <path d="M27 87C34 88 39 91 42 95M54 88L42 95M40 108L41 96" stroke-width="1"/>
    <path d="M83 82C74 82 69 76 71 68C80 67 85 72 85 79C89 71 96 69 102 74C99 82 93 85 86 82C91 88 89 95 82 98C76 92 77 86 83 82Z" fill="#fff"/>
    <path d="M74 72C80 75 84 78 85 82M99 76L85 82M83 95L84 83" stroke-width="1"/>
    <path d="M73 58C67 52 64 45 67 39C71 34 78 34 83 38C87 33 94 34 97 40C103 39 108 44 107 50C103 56 96 57 90 54C85 60 78 61 73 58Z" fill="#fff"/>
    <path d="M72 55C78 52 84 51 90 52C95 48 99 46 104 46M79 56L76 39M91 53L94 38" stroke-width="1"/>
    <circle cx="89" cy="49" r="3.1" fill="#fff"/><circle cx="89" cy="49" r="1"/>
  `,
  ),

  ornament(
    "chamomile-sprig",
    "Chamomile sprig",
    `
    <path d="M57 149Q55 132 58 116L61 94Q64 72 62 54L59 29
     M58 116Q36 110 21 91M61 94Q85 89 99 72M62 54Q46 51 24 40"/>
    ${leaf(58, 116, 92, 108, 5, false)}${leaf(61, 94, 42, 70, 5, false)}
    ${blossom(21, 91, 13, 8)}${blossom(99, 72, 15, 8)}
    ${blossom(24, 40, 13, 8)}${blossom(59, 29, 17, 8)}
  `,
  ),

  ornament(
    "fern-corner",
    "Fern corner",
    `
    <path d="M11 148Q16 125 25 106L39 81L56 58L75 38M11 148Q33 146 55 138L79 127L98 113"/>
    ${leaf(25, 106, 11, 76, 6, false)}${leaf(25, 106, 56, 94, 6, false)}
    ${leaf(39, 81, 27, 51, 6, false)}${leaf(39, 81, 71, 71, 6, false)}
    ${leaf(56, 58, 48, 30, 6, false)}${leaf(56, 58, 86, 49, 6, false)}
    ${leaf(75, 38, 70, 14, 5, false)}${leaf(75, 38, 102, 31, 5, false)}
    ${leaf(75, 38, 93, 9, 5, false)}
    ${leaf(55, 138, 60, 112, 6, false)}${leaf(55, 138, 82, 147, 5, false)}
    ${leaf(79, 127, 83, 100, 6, false)}${leaf(79, 127, 107, 132, 5, false)}
    ${leaf(98, 113, 113, 85, 6, false)}
  `,
  ),

  ornament(
    "asymmetric-side-spray",
    "Asymmetric side spray",
    `
    <path d="M15 148Q39 128 53 102Q67 76 73 54Q79 32 96 18
     M53 102Q33 94 23 72M73 54Q56 44 49 25M53 102Q80 97 98 78"/>
    ${leaf(53, 102, 39, 68, 7)}${leaf(73, 54, 102, 45, 7)}
    ${leaf(53, 102, 90, 116, 8)}${leaf(23, 72, 11, 47, 6)}
    ${blossom(96, 18, 12, 5)}${blossom(49, 25, 11, 5)}${blossom(98, 78, 13, 5)}
  `,
  ),

  ornament(
    "laurel-arc",
    "Laurel arc",
    `
    <path d="M17 150Q41 137 55 117Q62 107 67 96Q72 85 75 74Q78 63 79 52T78 30"/>
    ${leaf(55, 117, 24, 90, 10)}${leaf(55, 117, 99, 114, 10)}
    ${leaf(75, 74, 43, 48, 10)}${leaf(75, 74, 110, 53, 9)}
    ${leaf(78, 30, 55, 9, 8)}${leaf(78, 30, 97, 5, 7)}
    ${leaf(67, 96, 32, 68, 9)}${leaf(67, 96, 108, 85, 9)}
    ${leaf(79, 52, 49, 28, 8)}${leaf(79, 52, 108, 28, 8)}
  `,
  ),

  ornament(
    "cosmos-stem",
    "Cosmos stem",
    `
    <path d="M51 149Q53 130 52 114Q51 98 56 79Q61 60 79 32
     M52 114Q41 104 35 91L27 72M56 79Q50 74 46 68Q40 59 40 43M52 114Q63 107 72 98L88 78
     M35 91Q21 87 13 76M35 91Q37 81 34 71M46 68Q30 62 24 52
     M72 98Q74 85 70 76M72 98Q89 98 101 87M88 78L91 66M88 78L102 72"/>
    ${blossom(79, 32, 24, 8)}
  `,
  ),

  ornament(
    "seedhead-grass",
    "Meadow seedheads",
    `
    <path d="M50 149L51 132Q51 103 44 76L34 36M61 149Q60 89 70 25M71 149L71 138L73 119Q78 81 96 48
     M44 76Q34 74 19 61M73 119Q87 98 106 88"/>
    ${leaf(34, 36, 29, 12, 6)}${leaf(70, 25, 76, 5, 6)}
    ${leaf(96, 48, 107, 26, 6)}${leaf(19, 61, 9, 42, 5)}${leaf(106, 88, 116, 68, 5)}
    ${leaf(51, 132, 17, 93, 6, false)}${leaf(71, 138, 107, 115, 6, false)}
  `,
  ),
  crop(
    "tomato",
    "Vine tomato",
    "tomatoes tomato vine fruit obst tomaten tomate strauchtomate",
    `
    <path d="M64 65Q60 52 65 41Q72 22 89 12M65 41Q55 34 47 33"/>
    <path d="M47 33Q37 17 20 21L25 25L9 31L23 36L19 40Q35 46 47 33Z"/>
    <path d="M16 31Q31 30 47 33M30 25L38 32L29 37" stroke-width="1.6"/>
    <path d="M65 65C39 51 9 67 9 97C9 123 31 143 59 141C85 145 113 126 115 99C118 68 92 52 65 65Z" fill="#fff"/>
    <path d="M61 65Q52 57 37 58L53 68Q39 69 32 81Q49 74 59 76Q61 86 70 91L67 75Q81 78 94 74L74 67L87 55Q75 56 66 64L61 55Z" fill="#fff"/>
    <path d="M27 86Q17 98 25 113M29 119L32 122M103 89Q110 111 88 126M47 133Q57 136 65 134" stroke-width="1.6"/>
    `,
  ),
  crop(
    "bell-pepper",
    "Bell pepper",
    "capsicum sweet peppers paprika paprikaschote gemüsepaprika",
    `
    <path d="M56 49C54 33 65 18 83 11L87 17Q66 29 68 48" />
    <path d="M60 50C48 37 23 38 15 58C7 78 19 96 20 117C21 136 32 145 45 138
      C54 149 73 148 80 136C95 144 106 133 105 112C105 93 118 68 105 52C94 38 75 40 60 50Z"/>
    <path d="M44 137C32 118 42 100 35 79Q31 61 46 55M80 136C93 116 80 97 88 77Q94 59 78 54"/>
    <path d="M43 47Q54 46 58 40Q63 43 68 40Q72 46 85 47L71 53Q64 62 57 54Z" fill="#fff"/>
    <path d="M46 69Q43 75 47 88M48 95L48 101M24 60Q18 69 23 85M97 75L94 90M54 134Q62 139 70 132" stroke-width="1.6"/>
    `,
  ),
  crop(
    "cucumber",
    "Cucumber vine",
    "cucumbers gherkin pickle salad gurke gurken salatgurke einlegegurke",
    `
    <path d="M92 9Q82 22 86 44M84 26Q74 22 58 29M85 34C104 18 118 30 111 41C106 49 97 43 100 37Q102 34 105 37"/>
    <path d="M58 29L54 15L43 17L36 8L29 21L14 20L19 33L8 45L26 46L31 55L45 44L54 46Z"/>
    <path d="M58 29L19 41M39 35L36 16M28 38L21 27M48 32L34 48" stroke-width="1.6"/>
    <path d="M86 43C66 43 65 65 53 84C42 102 30 111 17 122C4 135 17 154 35 148
      C62 140 89 105 101 73C108 54 100 45 86 43Z" fill="#fff"/>
    <path d="M77 56Q61 106 24 131M93 75Q79 110 50 130" stroke-width="1.6"/>
    <path d="M89 54l-1 2M84 68l-1 2M76 84l-1 2M63 101l-1 2M48 117l-1 2M33 135l-1 1" stroke-width="2.6"/>
    `,
  ),
  crop(
    "garden-carrot",
    "Carrot",
    "carrots root roots möhre möhren karotte karotten wurzel rübe",
    `
    <path d="M71 66L77 53L80 45L84 36L87 26L90 14M70 66L68 52L64 42L59 32L51 19M74 67L82 61L91 55L100 50L112 46"/>
    <path d="M87 26L81 12M84 36L99 23M80 45L75 31M77 53L94 39M59 32L44 28M64 42L64 22M68 52L50 42M91 55L101 38M100 50L115 54M82 61L102 64"/>
    <path d="M18 150C28 130 34 97 48 69C56 53 65 55 77 62C91 70 95 78 84 92C66 116 40 140 18 150Z" fill="#fff"/>
    <path d="M47 71L61 78M41 85L50 90M82 95L66 86M72 106L65 102M31 114L41 119M54 126L46 122M55 65Q60 61 67 65" stroke-width="1.55"/>
    `,
  ),
  crop(
    "lettuce",
    "Butterhead lettuce",
    "salad greens lettuce head butterhead iceberg salat kopfsalat eisbergsalat blattsalat pflücksalat",
    `
    <path d="M17 79Q10 70 17 61Q10 46 27 43Q29 28 44 31Q53 16 65 27Q79 18 87 35Q104 31 104 50Q115 55 108 71"/>
    <path d="M32 79Q26 60 41 54Q40 38 57 43Q68 31 76 46Q94 42 92 66M44 84Q39 65 54 63Q59 49 72 60Q81 61 78 80"/>
    <path d="M62 140C41 138 22 125 20 110Q6 106 10 92Q1 83 12 74Q23 63 35 77Q44 71 52 84Q65 84 66 103Z" fill="#fff"/>
    <path d="M52 136C64 124 49 108 62 98Q55 81 72 78Q74 62 91 68Q101 54 111 67Q123 76 113 87Q121 104 104 110Q101 131 70 139L59 141Z" fill="#fff"/>
    <path d="M62 140Q69 102 98 82M76 104L78 91M83 96L99 95M24 87Q43 103 51 129M40 105L38 91M46 116L30 111" stroke-width="1.6"/>
    `,
  ),
  crop(
    "celery",
    "Celery stalks",
    "celery stalks stalk leafy greens sellerie staudensellerie stangensellerie bleichsellerie",
    `
    <path d="M44 144Q38 104 28 68L38 65Q51 95 57 122L53 46L65 45L68 120Q73 93 86 61L97 64Q84 102 80 144Q62 153 44 144Z"/>
    <path d="M57 122L58 141M68 120L67 142M59 56L62 134M35 74Q46 102 51 137M89 73Q78 105 74 137" stroke-width="1.6"/>
    <path d="M34 70Q21 77 11 62L18 60L5 47L20 45L18 34L31 39L38 35L41 49L47 50Q50 62 34 70Z
      M58 50Q42 40 45 22L52 25L57 7L65 18L75 13L72 31L78 31Q74 43 58 50Z
      M91 67Q77 58 80 44L86 46L90 31L101 36L114 27L111 45L120 48Q114 66 91 67Z" fill="#fff"/>
    <path d="M34 70L23 49M30 62L18 55M30 62L35 47M58 50L59 19M58 40L49 31M58 40L69 27M91 67L106 39M97 56L108 51M97 56L94 44" stroke-width="1.6"/>
    `,
  ),
  crop(
    "radish",
    "Garden radish",
    "radishes root radieschen rettich wurzel",
    `
    <path d="M61 79Q55 66 43 52M62 78L61 47M64 78Q71 66 82 57"/>
    <path d="M43 52Q26 57 23 43Q11 43 12 30Q4 14 21 17Q35 11 37 25Q49 24 46 37Q52 44 43 52Z
      M61 47Q47 42 52 30Q43 17 57 12Q68 1 74 17Q82 27 72 33Q75 43 61 47Z
      M82 57Q75 45 87 39Q84 25 99 27Q114 18 115 34Q118 46 106 48Q103 61 82 57Z" fill="#fff"/>
    <path d="M43 52L21 25M61 47L63 19M82 57L106 34" stroke-width="1.6"/>
    <path d="M60 75C34 71 21 87 26 107C29 121 42 129 55 131L62 136L68 130C84 127 96 116 96 99C96 81 80 71 60 75Z" fill="#fff"/>
    <path d="M62 136Q61 146 73 152M38 85Q31 93 37 103M41 109L45 112M88 96Q87 105 80 110"/>
    `,
  ),
  crop(
    "garden-pea",
    "Garden peas",
    "pea peas pea pod sweet garden snow pea erbse erbsen zuckererbse schote",
    `
    <path d="M95 45Q84 30 92 10M90 23C73 9 57 18 63 29C68 36 77 29 72 24M89 31L55 44"/>
    ${leaf(55, 44, 18, 30, 13)}
    ${leaf(55, 44, 29, 65, 10)}
    <path d="M94 41C66 44 66 73 44 97C34 109 22 118 10 126Q17 128 21 136C62 143 109 93 106 55Z"/>
    <path d="M17 130C59 125 94 82 100 48M30 132Q76 121 99 69"/>
    <g fill="#fff">
      <circle cx="87" cy="62" r="10"/><circle cx="74" cy="82" r="10.5"/>
      <circle cx="59" cy="101" r="10.5"/><circle cx="40" cy="117" r="9"/>
    </g>
    <path d="M84 46L78 37L90 39L94 31L100 40L113 42L104 55L98 47Z" fill="#fff"/>
    `,
  ),
  crop(
    "strawberry",
    "Strawberry",
    "strawberries berry berries fruit erdbeere erdbeeren beere obst",
    `
    <path d="M64 57Q58 27 88 11M63 37L48 31"/>
    <path d="M49 32L40 19L35 22L24 15L22 21L11 20L16 32L13 36L25 40L27 45L40 41Z"/>
    <path d="M49 32L21 26" stroke-width="1.6"/>
    <path d="M62 61C28 46 8 68 18 95C26 117 48 145 61 148C77 150 102 115 108 90C115 64 92 46 62 61Z"/>
    <path d="M62 54Q47 44 36 50L49 59Q34 61 27 73L55 66L61 83L69 66Q85 72 98 72L77 58L87 47Q72 44 62 54Z" fill="#fff"/>
    <path d="M30 84l2 4M46 78l1 4M79 78l-1 4M96 84l-2 4M42 96l2 4M61 93v4M83 96l-2 4M53 109l1 4M72 109l-1 4M62 125v4" stroke-width="2.6"/>
    `,
  ),
  crop(
    "chili-pepper",
    "Chili pepper",
    "chili chilli pepper hot peppers jalapeno cayenne capsicum peperoni chili scharf chilischote",
    `
    <path d="M80 49C86 31 76 19 63 15L65 9Q94 11 90 49Z"/>
    <path d="M85 47C65 43 58 59 59 77C61 105 48 128 12 141C37 149 76 132 94 104C114 73 111 50 85 47Z"/>
    <path d="M65 56Q72 43 79 42L91 43Q101 48 103 60L89 53L83 62L79 53Z" fill="#fff"/>
    <path d="M70 65Q65 72 67 86M67 93L65 100M86 104Q75 121 54 130" stroke-width="1.6"/>
    `,
  ),
  crop(
    "aubergine",
    "Aubergine",
    "eggplant aubergines melanzani eierfrucht",
    `
    <path d="M83 45Q92 29 78 13L86 9Q104 26 92 50Z"/>
    <path d="M89 44C68 32 59 53 53 70C47 85 19 82 12 107C5 130 29 153 54 146C87 137 110 91 107 64Q105 50 89 44Z"/>
    <path d="M58 62Q61 42 79 37L94 44Q110 49 108 71L98 60L90 77L82 57L69 65L70 53Z" fill="#fff"/>
    <path d="M64 77Q60 87 43 92M35 96Q19 103 22 118M65 132Q81 121 90 100" stroke-width="1.5"/>
    `,
  ),
  crop(
    "pumpkin",
    "Pumpkin",
    "pumpkins squash winter gourd hokkaido kürbis kürbisse speisekürbis",
    `
    <path d="M52 59Q64 41 54 17L66 13Q75 30 69 57Z"/>
    <path d="M67 40C88 14 114 34 104 45C97 53 85 43 92 37Q96 34 98 38"/>
    <path d="M61 58C49 48 35 48 28 59C5 59 1 107 17 123Q22 130 32 129Q45 141 61 135Q78 141 91 129Q107 132 114 111C122 87 113 58 96 59C86 47 71 50 61 58Z" fill="#fff"/>
    <path d="M61 58C34 60 33 136 61 135C87 137 89 61 61 58ZM45 51C17 56 12 115 32 129M78 52C106 56 110 115 91 129"/>
    <path d="M55 71Q48 85 51 104M32 73L29 83M91 115Q96 105 95 92" stroke-width="1.6"/>
    `,
  ),
];
