import {C, T} from './kit';

/** Caricaturas propias de futbolistas: peinado, barba, piel y dorsal. Sin fotos, escudos ni marcas. */
type Pelo = 'rizos' | 'rizosCortos' | 'corto' | 'medio' | 'rapado';
type Kit = 'barca' | 'espanyol' | 'madrid' | 'osasuna' | 'alaves' | 'atletico' | 'villarreal' | 'malaga' | 'racing' | 'portero' | 'porteroB';
type Rasgos = {nombre: string; n?: number; kit: Kit; piel: string; pelo: Pelo; color: string; puntas?: string; barba: number; alto?: number; cejas?: number};
export const GENTE = {
	lamine: {nombre: 'LAMINE YAMAL', n: 10, kit: 'barca', piel: '#A56C47', pelo: 'rizos', color: '#1f140e', puntas: '#C9994C', barba: 0, cejas: 5},
	raphinha: {nombre: 'RAPHINHA', n: 11, kit: 'barca', piel: '#C48E66', pelo: 'rizosCortos', color: '#1b120d', barba: 0.55, cejas: 6},
	cancelo: {nombre: 'CANCELO', n: 2, kit: 'barca', piel: '#DDA67E', pelo: 'corto', color: '#1a1310', barba: 0.88, cejas: 7},
	olmo: {nombre: 'DANI OLMO', n: 20, kit: 'barca', piel: '#EFBD99', pelo: 'medio', color: '#5b3b23', barba: 0.35, cejas: 5},
	jesus: {nombre: 'GABRIEL JESUS', n: 9, kit: 'barca', piel: '#A9734E', pelo: 'rapado', color: '#150f0b', barba: 0.5, cejas: 6},
	maguette: {nombre: 'MAGUETTE', kit: 'racing', piel: '#5E3926', pelo: 'rapado', color: '#0f0a08', barba: 0.3, alto: 1.05},
	zabiri: {nombre: 'ZABIRI', kit: 'racing', piel: '#CB9870', pelo: 'rizosCortos', color: '#1a110c', barba: 0.3},
	villalibre: {nombre: 'VILLALIBRE', kit: 'racing', piel: '#EBB893', pelo: 'medio', color: '#3a2618', barba: 0.9},
	dejong: {nombre: 'DE JONG', n: 21, kit: 'barca', piel: '#F3C6A5', pelo: 'medio', color: '#C79A55', barba: 0.12, cejas: 4},
	christensen: {nombre: 'CHRISTENSEN', n: 15, kit: 'barca', piel: '#F2C4A2', pelo: 'corto', color: '#A87B48', barba: 0.5, cejas: 4, alto: 1.03},
	gerard: {nombre: 'GERARD MARTÍN', n: 18, kit: 'barca', piel: '#EDBB96', pelo: 'corto', color: '#4a2f1d', barba: 0.3, cejas: 5},
	delapena: {nombre: 'DE LA PEÑA', kit: 'espanyol', piel: '#E9B48E', pelo: 'rapado', color: '#3a261a', barba: 0.4, cejas: 6},
	perico1: {nombre: '', kit: 'espanyol', piel: '#EDBB96', pelo: 'corto', color: '#3b281b', barba: 0.25},
	perico2: {nombre: '', kit: 'espanyol', piel: '#DDA67E', pelo: 'medio', color: '#1f1510', barba: 0.6},
	perico3: {nombre: '', kit: 'espanyol', piel: '#8A5A3C', pelo: 'rizosCortos', color: '#130d0a', barba: 0.2},
	mbappe: {nombre: 'MBAPPÉ', n: 10, kit: 'madrid', piel: '#8F5B3D', pelo: 'rapado', color: '#120c09', barba: 0.18, cejas: 5},
	fermin: {nombre: 'FERMÍN', n: 7, kit: 'barca', piel: '#F0C09C', pelo: 'medio', color: '#6b4527', barba: 0.15, cejas: 5},
	budimir: {nombre: 'BUDIMIR', kit: 'osasuna', piel: '#EFBE9B', pelo: 'corto', color: '#4b3222', barba: 0.6, alto: 1.05},
	boye: {nombre: 'BOYÉ', kit: 'alaves', piel: '#E6B089', pelo: 'corto', color: '#21160f', barba: 0.7},
	grimaldo: {nombre: 'GRIMALDO', kit: 'atletico', piel: '#E8B48F', pelo: 'corto', color: '#2b1c13', barba: 0.65},
	mikautadze: {nombre: 'MIKAUTADZE', kit: 'villarreal', piel: '#E9B793', pelo: 'corto', color: '#1d1410', barba: 0.6},
	robertof: {nombre: 'ROBERTO FDEZ.', kit: 'espanyol', piel: '#EDBB96', pelo: 'corto', color: '#3a271a', barba: 0.35},
	nino: {nombre: 'NIÑO', kit: 'malaga', piel: '#EFC09D', pelo: 'medio', color: '#4a3020', barba: 0.15},
	meta: {nombre: 'AGIRREZABALA', kit: 'portero', piel: '#EBB893', pelo: 'corto', color: '#3b281b', barba: 0.3},
	metaB: {nombre: '', kit: 'porteroB', piel: '#EFBD99', pelo: 'corto', color: '#4a3020', barba: 0.15},
} satisfies Record<string, Rasgos>;
export type Quien = keyof typeof GENTE;
const KIT: Record<Kit, {a: string; b: string; manga: string; short: string; media: string; num: string}> = {
	barca: {a: '#163C86', b: '#A3123A', manga: '#163C86', short: '#14306B', media: '#14306B', num: C.oro},
	espanyol: {a: '#F7F8FB', b: '#1F6FD1', manga: '#1F6FD1', short: '#1B57B0', media: '#1B57B0', num: '#fff'},
	madrid: {a: '#FCFCFA', b: '#FCFCFA', manga: '#FCFCFA', short: '#F1F1EE', media: '#F1F1EE', num: '#26264f'},
	osasuna: {a: '#C4122F', b: '#C4122F', manga: '#C4122F', short: '#14224A', media: '#14224A', num: '#fff'},
	alaves: {a: '#1C50B5', b: '#F7F8FB', manga: '#1C50B5', short: '#1C50B5', media: '#F7F8FB', num: '#fff'},
	atletico: {a: '#F7F8FB', b: '#CB2233', manga: '#CB2233', short: '#1E3A86', media: '#CB2233', num: '#fff'},
	villarreal: {a: '#F7DC2E', b: '#F7DC2E', manga: '#F7DC2E', short: '#F7DC2E', media: '#F7DC2E', num: '#123'},
	malaga: {a: '#F7F8FB', b: '#62B3E6', manga: '#62B3E6', short: '#F7F8FB', media: '#62B3E6', num: '#123'},
	racing: {a: '#FBFBF7', b: '#FBFBF7', manga: '#138A4B', short: '#191b20', media: '#191b20', num: '#fff'},
	portero: {a: '#F2C230', b: '#F2C230', manga: '#F2C230', short: '#F2C230', media: '#F2C230', num: '#222'},
	porteroB: {a: '#35B57A', b: '#35B57A', manga: '#35B57A', short: '#35B57A', media: '#35B57A', num: '#fff'},
};

/** Ángulos en radianes desde la vertical hacia abajo (+ derecha): [brazo, antebrazo] y [muslo, pierna]. i/d = lado de la imagen. */
export type Pose = {bi: [number, number]; bd: [number, number]; pi: [number, number]; pd: [number, number]; giro?: number; salto?: number; cara?: 'feliz' | 'serio' | 'triste' | 'grito'};
export const quieto = (t = 0): Pose => ({bi: [-0.3 + 0.03 * Math.sin(t * 4), -0.08], bd: [0.3 - 0.03 * Math.sin(t * 4), 0.08], pi: [-0.1, -0.03], pd: [0.1, 0.03]});
export const corre = (t: number): Pose => {
	const s = Math.sin(t * 13), p = (q: number): [number, number] => [0.62 * q, 0.62 * q - 0.95 * Math.max(0, 0.35 - q)];
	return {bi: [-0.65 * s - 0.1, -0.65 * s + 1.1], bd: [0.65 * s, 0.65 * s + 1.2], pi: p(s), pd: p(-s), giro: 5, salto: Math.abs(Math.cos(t * 13)) * 10, cara: 'serio'};
};
const mez = (a: number, b: number, q: number) => a + (b - a) * q;
/** q de 0 (pierna atrás) a 1 (después del golpe). */
export const tira = (q: number): Pose => ({bi: [-1.15, -1.5], bd: [mez(1.3, 0.7, q), mez(1.6, 0.4, q)], pi: [-0.16, -0.05], pd: [mez(-0.75, 1.05, q), mez(-1.9, 1.15, q)], giro: mez(8, -9, q), cara: 'serio'});
export const celebra = (t: number): Pose => ({bi: [-2.45, -2.85 + 0.15 * Math.sin(t * 12)], bd: [2.45, 2.85 - 0.15 * Math.sin(t * 12)], pi: [-0.25, -0.12], pd: [0.25, 0.12], salto: Math.abs(Math.sin(t * 7)) * 26, cara: 'grito'});
export const lamenta = (): Pose => ({bi: [-2.05, 2.25], bd: [2.05, -2.25], pi: [-0.12, -0.03], pd: [0.12, 0.03], cara: 'triste'});
export const vuela = (q: number, d: number): Pose => ({bi: [mez(-0.5, -2.4, q), mez(-0.3, -2.7, q)], bd: [mez(0.5, 2.4, q), mez(0.3, 2.7, q)], pi: [-0.3, mez(-0.1, -0.5, q)], pd: [0.3, mez(0.1, 0.5, q)], giro: d * 62 * q, cara: 'serio'});

const NEGRO = '#150e0b';
type Pt = [number, number];
const punta = ([x, y]: Pt, a: number, l: number): Pt => [x + Math.sin(a) * l, y + Math.cos(a) * l];
const ent = ([a, b]: Pt, [c, d]: Pt, q: number): Pt => [a + (c - a) * q, b + (d - b) * q];
const L = (...p: Pt[]) => 'M' + p.map((q) => q.join(' ')).join(' L');

export const Cabeza = ({r, cara}: {r: Rasgos; cara: string}) => {
	const pel = r.color, osc = {fill: 'none', stroke: NEGRO, strokeLinecap: 'round' as const};
	const bolas = (n: number, rad: number, ax: number, ay: number, y0: number, a0 = Math.PI, a1 = 2 * Math.PI) => Array.from({length: n}, (_, i) => { const a = a0 + ((a1 - a0) * i) / (n - 1); return [ax * Math.cos(a), y0 + ay * Math.sin(a), rad] as const; });
	const rizos = r.pelo === 'rizos' ? [...bolas(9, 13, 37, 42, -388), ...bolas(7, 13, 25, 29, -397), ...bolas(4, 12, 12, 14, -404)] : r.pelo === 'rizosCortos' ? [...bolas(11, 8.5, 33, 30, -391), ...bolas(8, 9, 23, 20, -397), ...bolas(5, 9, 11, 9, -402)] : [];
	return <g transform="translate(0 -318) scale(1.2) translate(0 318)">
		{[-1, 1].map((d) => <g key={d}><ellipse cx={d * 37} cy={-366} rx={7} ry={11} fill={r.piel} stroke={NEGRO} strokeWidth={4} /></g>)}
		<path d="M-36 -386 Q-38 -342 -21 -327 Q0 -313 21 -327 Q38 -342 36 -386 Q34 -420 0 -421 Q-34 -420 -36 -386Z" fill={r.piel} stroke={NEGRO} strokeWidth={5} />
		<path d="M14 -418 Q36 -410 34 -380 Q36 -345 20 -328 Q10 -320 0 -319 Q24 -338 24 -372 Q26 -400 14 -418Z" fill="#000" opacity=".09" />
		{/* barba y bigote */}
		<path d="M-35 -374 Q-37 -342 -21 -328 Q0 -315 21 -328 Q37 -342 35 -374 Q31 -354 19 -354 Q0 -361 -19 -354 Q-31 -354 -35 -374Z" fill={pel} opacity={r.barba} />
		{/* degradado de los lados */}
		<path d="M-36 -374 Q-38 -404 -24 -413 L-22 -400 Q-31 -392 -31 -374Z M36 -374 Q38 -404 24 -413 L22 -400 Q31 -392 31 -374Z" fill={pel} opacity=".75" />
		{r.pelo === 'corto' && <path d="M-36 -386 Q-44 -430 -6 -435 Q44 -440 37 -386 Q34 -400 24 -406 Q4 -404 -22 -408 Q-33 -402 -36 -386Z" fill={pel} stroke={NEGRO} strokeWidth={4} strokeLinejoin="round" />}
		{r.pelo === 'medio' && <><path d="M-38 -372 Q-50 -432 -6 -440 Q50 -442 40 -370 Q36 -394 27 -403 Q8 -396 -10 -410 Q-30 -402 -38 -372Z" fill={pel} stroke={NEGRO} strokeWidth={4} strokeLinejoin="round" /><path d="M-22 -426 Q4 -424 24 -412 M-32 -410 Q-22 -422 -6 -424" {...osc} strokeWidth={2.5} opacity=".45" /></>}
		{r.pelo === 'rapado' && <path d="M-36 -388 Q-37 -426 0 -427 Q37 -426 36 -388 Q32 -405 22 -408 Q0 -412 -22 -408 Q-32 -405 -36 -388Z" fill={pel} opacity=".93" />}
		{rizos.map(([x, y, q], i) => <circle key={'s' + i} cx={x} cy={y} r={q + 2.5} fill={NEGRO} />)}
		{rizos.map(([x, y, q], i) => <circle key={'f' + i} cx={x} cy={y} r={q} fill={r.puntas && [1, 3, 5, 7, 10, 12, 14, 17].includes(i) ? r.puntas : pel} />)}
		{rizos.map(([x, y, q], i) => <path key={'b' + i} d={`M${x - q * 0.45} ${y} A${q * 0.5} ${q * 0.5} 0 0 1 ${x + q * 0.4} ${y - q * 0.25}`} fill="none" stroke="#fff" strokeWidth={1.6} opacity=".22" />)}
		{/* cara */}
		<path d={cara === 'triste' ? 'M-25 -382 L-9 -388 M25 -382 L9 -388' : 'M-26 -384 Q-17 -391 -8 -385 M26 -384 Q17 -391 8 -385'} {...osc} stroke={pel} strokeWidth={r.cejas ?? 5} />
		{[-16, 16].map((x) => <g key={x}><ellipse cx={x} cy={-373} rx={7} ry={cara === 'grito' ? 4 : 5.5} fill="#fff" /><circle cx={x} cy={-373} r={4} fill="#2a1810" /><circle cx={x + 1.3} cy={-374.5} r={1.3} fill="#fff" /><path d={`M${x - 8} -376 Q${x} -381 ${x + 8} -376`} {...osc} strokeWidth={2.6} /></g>)}
		<path d="M-2 -370 Q-7 -358 -5 -356 Q0 -353 6 -356" {...osc} strokeWidth={2.8} opacity=".65" />
		{cara === 'grito' ? <path d="M-13 -347 Q0 -351 13 -347 Q12 -329 0 -328 Q-12 -329 -13 -347Z" fill="#5a1414" stroke={NEGRO} strokeWidth={3} /> : null}
		{cara === 'grito' && <path d="M-10 -345.500 Q0 -348.500 10 -345.500 L9 -341 H-9Z" fill="#fff" />}
		{cara === 'feliz' && <><path d="M-13 -346 Q0 -343 13 -346 Q9 -334 0 -334 Q-9 -334 -13 -346Z" fill="#fff" stroke={NEGRO} strokeWidth={3} /></>}
		{cara === 'serio' && <path d="M-9 -342 Q0 -340 9 -342" {...osc} strokeWidth={3.4} />}
		{cara === 'triste' && <path d="M-10 -338 Q0 -347 10 -338" {...osc} strokeWidth={3.4} />}
	</g>;
};

/** Pies en (0,0); alto ≈ 445·k. */
export const Persona = ({q, x, y, k = 1, pose = quieto(), espejo, cap}: {q: Quien; x: number; y: number; k?: number; pose?: Pose; espejo?: boolean; cap?: boolean}) => {
	const r: Rasgos = GENTE[q], c = KIT[r.kit], e = k * (r.alto ?? 1), id = `p-${q}`;
	const hi: Pt = [-54, -296], hd: Pt = [54, -296], ci: Pt = [-24, -176], cd: Pt = [24, -176];
	const brazo = (h: Pt, [a, b]: [number, number]) => { const m = punta(h, a, 60), f = punta(m, b, 58); return <g key={h[0]} strokeLinecap="round" strokeLinejoin="round" fill="none">
		<path d={L(h, m, f)} stroke={NEGRO} strokeWidth={35} /><path d={L(h, m, f)} stroke={r.piel} strokeWidth={25} /><circle cx={f[0]} cy={f[1]} r={15} fill={r.kit.startsWith('portero') ? '#fff' : r.piel} stroke={NEGRO} strokeWidth={5} />
		{!r.kit.startsWith('portero') && <path d={L(h, ent(h, m, 0.72))} stroke={NEGRO} strokeWidth={45} strokeLinecap="butt" />}<circle cx={h[0]} cy={h[1]} r={17} fill={c.manga} stroke="none" /><path d={r.kit.startsWith('portero') ? L(h, m, ent(m, f, 0.7)) : L(h, ent(h, m, 0.66))} stroke={c.manga} strokeWidth={r.kit.startsWith('portero') ? 28 : 36} strokeLinecap={r.kit.startsWith('portero') ? 'round' : 'butt'} />
		{cap && h[0] > 0 && <><path d={L(ent(h, m, 0.3), ent(h, m, 0.66))} stroke={NEGRO} strokeWidth={46} strokeLinecap="butt" /><path d={L(ent(h, m, 0.34), ent(h, m, 0.62))} stroke="#F6C944" strokeWidth={40} strokeLinecap="butt" /><path d={L(ent(h, m, 0.44), ent(h, m, 0.52))} stroke="#D5202F" strokeWidth={40} strokeLinecap="butt" /></>}
	</g>; };
	const pierna = (h: Pt, [a, b]: [number, number], d: number) => { const m = punta(h, a, 84), f = punta(m, b, 82), g = (-b * 180) / Math.PI; return <g key={h[0]} strokeLinecap="round" strokeLinejoin="round" fill="none">
		<path d={L(h, m, ent(m, f, 0.9))} stroke={NEGRO} strokeWidth={42} strokeLinecap="butt" /><path d={L(h, m, ent(m, f, 0.9))} stroke={r.piel} strokeWidth={31} strokeLinecap="butt" />
		<path d={L(ent(m, f, 0.3), f)} stroke={c.media} strokeWidth={33} strokeLinecap="butt" /><path d={L(ent(m, f, 0.28), ent(m, f, 0.42))} stroke={r.kit === 'barca' ? c.b : r.kit === 'racing' ? '#138A4B' : c.media} strokeWidth={33} strokeLinecap="butt" />
		<g transform={`translate(${f[0]} ${f[1]}) rotate(${g}) scale(${d} 1)`}><path d="M-19 -12 H17 Q44 -8 46 12 H-20Z" fill={r.kit === 'barca' ? '#F5F5F0' : '#E8542F'} stroke={NEGRO} strokeWidth={5} /></g>
		<path d={L(h, ent(h, m, 0.62))} stroke={NEGRO} strokeWidth={58} strokeLinecap="butt" /><path d={L(h, ent(h, m, 0.56))} stroke={c.short} strokeWidth={48} strokeLinecap="butt" />
	</g>; };
	return <g transform={`translate(${x} ${y}) scale(${espejo ? -e : e} ${e})`}>
		<ellipse cx={0} cy={4} rx={82} ry={13} fill="#000" opacity=".28" />
		<g transform={`translate(0 ${-10 - (pose.salto ?? 0)}) rotate(${pose.giro ?? 0} 0 -170)`}>
			{pierna(ci, pose.pi, pose.pd[0] > 0.3 || (pose.giro ?? 0) > 2 ? 1 : -1)}{pierna(cd, pose.pd, 1)}
			{pose.bi[0] > -1.9 && brazo(hi, pose.bi)}{pose.bd[0] < 1.9 && brazo(hd, pose.bd)}
			<path d="M-47 -200 L-50 -150 H50 L47 -200Z" fill={c.short} stroke={NEGRO} strokeWidth={5} />
			{r.n && <g transform={espejo ? 'translate(28 0) scale(-1 1) translate(-28 0)' : undefined}><T x={28} y={-152} s={30} c={c.num}>{r.n}</T></g>}
			<path d="M-17 -335 V-300 H17 V-335Z" fill={r.piel} stroke={NEGRO} strokeWidth={5} /><path d="M-16 -326 Q0 -308 16 -326 V-314 H-16Z" fill="#000" opacity=".18" />
			<clipPath id={id}><path d="M-20 -318 Q-58 -314 -68 -292 L-50 -182 H50 L68 -292 Q58 -314 20 -318 Q0 -296 -20 -318Z" /></clipPath>
			<g clipPath={`url(#${id})`}><rect x={-80} y={-330} width={160} height={160} fill={c.a} />{['barca', 'espanyol', 'alaves', 'atletico', 'malaga'].includes(r.kit) && [-58, -12, 34].map((w) => <rect key={w} x={w} y={-330} width={24} height={160} fill={c.b} />)}{r.kit === 'racing' && <path d="M-80 -330 H-48 L-40 -170 H-80Z M80 -330 H48 L40 -170 H80Z" fill="#138A4B" />}<path d="M30 -330 L66 -290 L46 -170 H24 Q44 -240 30 -330Z" fill="#000" opacity=".13" /></g>
			<path d="M-20 -318 Q-58 -314 -68 -292 L-50 -182 H50 L68 -292 Q58 -314 20 -318 Q0 -296 -20 -318Z" fill="none" stroke={NEGRO} strokeWidth={5.5} strokeLinejoin="round" />
			<Cabeza r={r} cara={pose.cara ?? 'feliz'} />
			{pose.bi[0] <= -1.9 && brazo(hi, pose.bi)}{pose.bd[0] >= 1.9 && brazo(hd, pose.bd)}
		</g>
	</g>;
};
/** Hoja de prueba. */
export const Personas = () => (
	<svg width={1800} height={1100} style={{background: '#2a56b0'}}>
		{(Object.keys(GENTE) as Quien[]).map((q, i) => <g key={q}><Persona q={q} x={130 + (i % 10) * 172} y={500} k={0.95} /><T x={130 + i * 172} y={545} s={18}>{GENTE[q].nombre}</T></g>)}
		<Persona q="raphinha" x={150} y={1020} pose={tira(0)} /><Persona q="raphinha" x={400} y={1020} pose={tira(1)} /><Persona q="lamine" x={670} y={1040} pose={celebra(0)} /><Persona q="lamine" x={900} y={1020} pose={lamenta()} /><Persona q="cancelo" x={1130} y={1020} pose={corre(0.1)} /><Persona q="meta" x={1400} y={960} pose={vuela(1, 1)} />
	</svg>
);
