import {loadFont} from '@remotion/fonts';
import type {CSSProperties, ReactNode} from 'react';
import {Easing, Img, getInputProps, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';

export const FPS = 30;
export const C = {azul: '#14357A', noche: '#0B1B42', carmesi: '#9C102D', rojo: '#C8193F', oro: '#DCA846', hueso: '#F3EFE3', piel: '#EDAE89', pelo: '#4E2919', cielo: '#2F62C4', verde: '#2E9E5B', cesped: '#1E7A45'};
loadFont({family: 'Marca', url: staticFile('fonts/Inter-Black.otf'), weight: '900'});
loadFont({family: 'Marca', url: staticFile('fonts/Inter-Bold.otf'), weight: '700'});
export const F = 'Marca';

export type Palabra = {t: string; s: number};
export type Voz = {dur: number; palabras: Palabra[]};

/** Segundos dentro de la escena. */
export const useT = () => useCurrentFrame() / FPS;
export const muelle = (t: number, a = 0, damping = 12) =>
	t < a ? 0 : spring({frame: (t - a) * FPS, fps: FPS, config: {damping, mass: 0.6, stiffness: 160}});
export const tramo = (t: number, a: number, b: number, x = 0, y = 1) =>
	interpolate(t, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
/** Momento en que se dice la n-ésima palabra que empieza así. */
export const cuando = (v: Voz, txt: string) => {
	const p = v.palabras.find((q) => q.t.toLowerCase().includes(txt.toLowerCase()));
	if (!p) throw new Error('No se dice: ' + txt);
	return p.s;
};
export const sacudida = (t: number, a: number, f = 14) =>
	t < a || t > a + 0.45 ? 0 : Math.sin((t - a) * 75) * f * (1 - (t - a) / 0.45);

export const Fondo = () => {
	const f = useCurrentFrame();
	return (
		<svg width={1080} height={1920} style={{position: 'absolute'}}>
			<defs>
				<radialGradient id="luz" cx="50%" cy="34%" r="75%"><stop offset="0" stopColor="#2a56b0" /><stop offset=".55" stopColor={C.azul} /><stop offset="1" stopColor={C.noche} /></radialGradient>
				<linearGradient id="haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".20" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
				<pattern id="puntos" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.2" fill="#fff" opacity=".07" /></pattern>
			</defs>
			<rect width={1080} height={1920} fill="url(#luz)" />
			<rect width={1080} height={1920} fill="url(#puntos)" />
			{[0, 1].map((i) => (
				<g key={i} transform={`rotate(${(i ? 1 : -1) * (17 + 5 * Math.sin((f / TOTAL_FONDO) * Math.PI * 12))} ${i ? 1080 : 0} -60)`}>
					<path d={i ? 'M1050 -60 L1110 -60 L1300 1500 L820 1500Z' : 'M-30 -60 L30 -60 L260 1500 L-220 1500Z'} fill="url(#haz)" />
				</g>
			))}
			{/* césped */}
			<path d="M0 1560 Q540 1470 1080 1560 V1920 H0Z" fill={C.cesped} />
			{[0, 2, 4].map((i) => <path key={i} d={`M${540 + (i - 2.5) * 130} 1512 L${540 + (i - 1.5) * 130} 1512 L${540 + (i - 1.5) * 330} 1920 L${540 + (i - 2.5) * 330} 1920Z`} fill="#fff" opacity=".07" />)}
			<path d="M0 1560 Q540 1470 1080 1560" stroke={C.hueso} strokeWidth="7" fill="none" opacity=".75" />
		</svg>
	);
};
let TOTAL_FONDO = 1;
export const fijarTotal = (n: number) => { TOTAL_FONDO = n; };

export const Titulo = ({children, a = 0, tam = 92, fijo}: {children: ReactNode; a?: number; tam?: number; fijo?: boolean}) => {
	const t = useT();
	const p = fijo ? 1 : muelle(t, a, 11);
	return (
		<div style={{position: 'absolute', top: 262, left: 70, width: 880, height: 210, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: tam, lineHeight: 1.02, letterSpacing: -2.5, color: C.hueso, textShadow: '0 7px 0 rgba(5,12,34,.75)', transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 1.6)}}>
			<div>{children}</div>
		</div>
	);
};
export const Oro = ({children}: {children: ReactNode}) => <span style={{color: C.oro}}>{children}</span>;

export const Pasos = ({activo}: {activo: number}) => {
	const t = useT();
	return (
		<div style={{position: 'absolute', top: 178, left: 230, width: 560, display: 'flex', gap: 14}}>
			{[1, 2, 3, 4].map((n) => (
				<div key={n} style={{flex: 1, height: 18, borderRadius: 9, background: 'rgba(255,255,255,.2)', overflow: 'hidden'}}>
					<div style={{height: '100%', borderRadius: 9, background: C.oro, width: `${n < activo ? 100 : n === activo ? tramo(t, 0, 0.5) * 100 : 0}%`}} />
				</div>
			))}
		</div>
	);
};

export const Roberto = ({s, a = 0, fijo, alto = 455}: {s: string; a?: number; fijo?: boolean; alto?: number}) => {
	const t = useT();
	const p = fijo ? 1 : muelle(t, a, 10);
	const b = Math.sin(useCurrentFrame() * 0.21) * (fijo ? 0 : 1);
	return (
		<div style={{position: 'absolute', left: 0, width: 1020, top: 1640 - alto, height: alto, display: 'flex', justifyContent: 'center', transformOrigin: '50% 100%', transform: `translateY(${(1 - p) * 420}px) rotate(${b * 1.6}deg) scale(${1 + b * 0.012},${1 - b * 0.012})`}}>
			<Img src={staticFile(`stickers/${s}.webp`)} style={{height: alto, filter: 'drop-shadow(0 12px 12px rgba(0,0,0,.4))'}} />
		</div>
	);
};

export const Subs = ({v}: {v: Voz}) => {
	const t = useT();
	const pags: Palabra[][] = [];
	let act: Palabra[] = [];
	if (getInputProps().mini) return null; // miniatura: sin subtítulo
	for (const p of v.palabras) {
		if (act.length && [...act, p].map((x) => x.t).join(' ').length > 22) { pags.push(act); act = []; }
		act.push(p);
		const letras = act.map((x) => x.t).join(' ').length;
		if (/[.,:?!…]$/.test(p.t) || act.length === 4 || letras > 19) { pags.push(act); act = []; }
	}
	if (act.length) pags.push(act);
	let i = 0;
	pags.forEach((p, n) => { if (n && t >= p[0].s - 0.04) i = n; });
	const pag = pags[i];
	const e = i === 0 ? 1 : muelle(t, pag[0].s - 0.04, 13);
	return (
		<div style={{position: 'absolute', top: 1040, left: 70, width: 880, height: 130, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, flexWrap: 'wrap', fontFamily: F, fontWeight: 900, fontSize: 70, lineHeight: 1, letterSpacing: -1.5, transform: `scale(${0.85 + 0.15 * e})`}}>
			{pag.map((p, n) => {
				const on = t >= p.s - 0.04 && (n === pag.length - 1 || t < pag[n + 1].s - 0.04);
				return <span key={n} style={{color: on ? C.oro : '#fff', WebkitTextStroke: '14px #071230', paintOrder: 'stroke fill', transform: `scale(${on ? 1.07 : 1})`, display: 'inline-block'} as CSSProperties}>{p.t}</span>;
			})}
		</div>
	);
};

export const Fuente = ({children}: {children: ReactNode}) => (
	<div style={{position: 'absolute', top: 992, left: 70, width: 880, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 27, color: C.hueso, opacity: 0.8}}>{children}</div>
);

/** Zona de gráficos: 900×500 en y=485. */
export const Lienzo = ({children}: {children: ReactNode}) => (
	<svg viewBox="0 0 900 500" width={900} height={500} style={{position: 'absolute', left: 60, top: 485, overflow: 'visible'}}>{children}</svg>
);
export const T = ({x, y, s = 40, c = C.hueso, children, a = 'middle', w = 900}: {x: number; y: number; s?: number; c?: string; children: ReactNode; a?: 'middle' | 'start' | 'end'; w?: number}) => (
	<text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontFamily={F} fontWeight={w} letterSpacing={-0.5}>{children}</text>
);

/** Jugador genérico, sin parecido con nadie real. Alto ≈ 400, pies en (0,0). */
export const Jugador = ({x, y, k = 1, brazos = 0, triste = false, color1 = C.azul, color2 = C.carmesi, piel = C.piel, pelo = C.pelo}: {x: number; y: number; k?: number; brazos?: number; triste?: boolean; color1?: string; color2?: string; piel?: string; pelo?: string}) => {
	const L = {stroke: '#1d120e', strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
	const id = 'cam' + color1.slice(1) + color2.slice(1);
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			<ellipse cx="0" cy="2" rx="100" ry="14" fill="#000" opacity=".28" />
			<g {...L}>
				<path d="M-42 -105 L-46 -22 H-14 L-8 -105Z M42 -105 L46 -22 H14 L8 -105Z" fill={piel} />
				<path d="M-47 -62 L-46 -20 H-13 L-10 -62Z M47 -62 L46 -20 H13 L10 -62Z" fill={color1} />
				<path d="M-62 0 Q-62 -24 -30 -24 H-10 V0Z M62 0 Q62 -24 30 -24 H10 V0Z" fill="#20242f" />
				<path d="M-56 -160 L-60 -92 H-4 L0 -116 L4 -92 H60 L56 -160Z" fill={color1} />
				{[-1, 1].map((d) => (
					<g key={d} transform={`translate(${d * 56} -236) rotate(${d * (18 - brazos * 140)})`}>
						<path d={`M-14 0 L-13 92 Q0 108 13 92 L14 0Z`} fill={piel} />
						<path d="M-23 -14 L-21 46 H21 L23 -14Z" fill={d < 0 ? color1 : color2} />
					</g>
				))}
				<clipPath id={id}><path d="M-64 -252 Q0 -274 64 -252 L58 -142 H-58Z" /></clipPath>
				<path d="M-64 -252 Q0 -274 64 -252 L58 -142 H-58Z" fill={color1} />
				<g clipPath={`url(#${id})`} stroke="none">{[-46, -4, 38].map((q) => <rect key={q} x={q} y={-280} width={21} height={150} fill={color2} />)}</g>
				<path d="M-64 -252 Q0 -274 64 -252 L58 -142 H-58Z" fill="none" />
				<path d="M-18 -276 V-256 Q0 -240 18 -256 V-276Z" fill={piel} />
				<circle cx="-62" cy="-332" r="14" fill={piel} /><circle cx="62" cy="-332" r="14" fill={piel} />
				<path d="M-62 -350 Q-62 -270 0 -268 Q62 -270 62 -350 Q50 -400 0 -400 T-62 -350Z" fill={piel} />
				<path d="M-66 -335 Q-82 -420 -10 -424 Q74 -430 66 -335 Q54 -352 50 -374 Q10 -362 -22 -382 Q-50 -372 -66 -335Z" fill={pelo} />
			</g>
			<circle cx="-24" cy="-326" r="8" fill="#1d120e" /><circle cx="24" cy="-326" r="8" fill="#1d120e" />
			<path d={triste ? 'M-16 -290 Q0 -304 16 -290' : 'M-20 -302 Q0 -280 20 -302'} fill="none" {...L} strokeWidth={6} />
		</g>
	);
};

/** Reja que baja: p=1 cerrada. */
export const Reja = ({p, dx = 0}: {p: number; dx?: number}) => (
	<g opacity={p > 0.01 ? 1 : 0} transform={`translate(${dx} ${-(1 - p) * 560})`}>
		{Array.from({length: 8}, (_, i) => (
			<g key={i}><rect x={130 + i * 88} y={-10} width={24} height={500} rx={8} fill="#A9B4C8" stroke="#0a1431" strokeWidth={6} /><rect x={136 + i * 88} y={-4} width={6} height={488} fill="#fff" opacity=".55" /></g>
		))}
		{[40, 410].map((y) => <rect key={y} x={105} y={y} width={690} height={34} rx={10} fill="#7E8CA8" stroke="#0a1431" strokeWidth={6} />)}
		<g transform="translate(450 330)">
			<path d="M-34 -8 V-46 A34 34 0 0 1 34 -46 V-8" fill="none" stroke="#0a1431" strokeWidth={30} /><path d="M-34 -8 V-46 A34 34 0 0 1 34 -46 V-8" fill="none" stroke={C.hueso} strokeWidth={17} />
			<rect x={-62} y={-14} width={124} height={98} rx={16} fill={C.oro} stroke="#0a1431" strokeWidth={7} /><circle cx="0" cy="26" r="13" fill="#0a1431" /><rect x={-6} y={28} width={12} height={30} rx={5} fill="#0a1431" />
		</g>
	</g>
);
export const Balon = ({x, y, r = 40, g = 0}: {x: number; y: number; r?: number; g?: number}) => (
	<g transform={`translate(${x} ${y}) rotate(${g}) scale(${r / 40})`}>
		<circle r="40" fill="#fff" stroke="#111" strokeWidth="5" />
		<path d="M0 -15 L14 -5 L9 12 H-9 L-14 -5Z" fill="#111" />
		{[0, 72, 144, 216, 288].map((q) => <g key={q} transform={`rotate(${q})`}><path d="M0 -15 V-28" stroke="#111" strokeWidth="4" /><path d="M-11 -37 L0 -27 L11 -37" fill="#111" stroke="#111" strokeWidth="3" /></g>)}
	</g>
);
/** Confeti que estalla en el segundo a. */
export const Confeti = ({a}: {a: number}) => {
	const t = useT() - a;
	if (t < 0) return null;
	return <svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: 80}, (_, i) => {
		const q = random('a' + i) * 6.28, s = 350 + random('s' + i) * 900, e = 1 - Math.exp(-t * 2);
		return <rect key={i} width={16} height={26} rx={3} fill={[C.oro, C.rojo, C.cielo, C.hueso][i % 4]} transform={`translate(${540 + Math.cos(q) * s * e * 0.9} ${760 + Math.sin(q) * s * e + t * t * 300}) rotate(${t * 400 + i * 40})`} />;
	})}</svg>;
};
