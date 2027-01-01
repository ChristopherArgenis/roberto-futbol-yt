import type {ReactNode} from 'react';
import {C, T, muelle, sacudida, tramo, useT} from './kit';

export const N = '#0a1431';
export const REAL = {color1: '#F4F6FB', color2: '#2F6BD0'};
export const PORTERO = {color1: '#E9B93B', color2: '#E9B93B'};

/* ---------- piezas ---------- */
export const PIEL = ['#EDAE89', '#8D5636', '#C98A5E', '#F2C29F', '#6E4028'];
export const PELO = ['#4E2919', '#17110f', '#2b1a12', '#B9853F', '#17110f'];
export const tono = (i: number) => ({piel: PIEL[(i * 3) % 5], pelo: PELO[(i * 3) % 5]});

export const Placa = ({x, y, w, children, fondo = C.carmesi, c = C.hueso, s = 38}: {x: number; y: number; w: number; children: ReactNode; fondo?: string; c?: string; s?: number}) => (
	<g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.45} fill={fondo} stroke={N} strokeWidth={6} /><T x={0} y={s * 0.36} s={s} c={c}>{children}</T></g>
);
export const Marcador = ({a, b, y = 30, n, rival = 'R. SOCIEDAD'}: {a: number; b: number; y?: number; n: number; rival?: string}) => (
	<g transform={`translate(450 ${y}) scale(${muelle(useT(), a, 10)})`}>
		<rect x={-330} y={-46} width={660} height={92} rx={20} fill="#071230" stroke={C.oro} strokeWidth={7} /><T x={0} y={17} s={48}>BARÇA {n} – {b} {rival}</T>
	</g>
);
export const Ficha = ({x, y, eq = 'b', n, r = 27, o = 1}: {x: number; y: number; eq?: 'b' | 'r' | 'p'; n?: string; r?: number; o?: number}) => (
	<g transform={`translate(${x} ${y})`} opacity={o}>
		<ellipse cy={r * 0.9} rx={r} ry={r * 0.35} fill="#000" opacity=".25" />
		<circle r={r} fill={eq === 'b' ? C.azul : eq === 'r' ? REAL.color1 : PORTERO.color1} stroke={eq === 'b' ? '#fff' : N} strokeWidth={5} />
		{eq !== 'p' && <path d={`M${-r * 0.36} ${-r * 0.82} V${r * 0.82} M${r * 0.36} ${-r * 0.82} V${r * 0.82}`} stroke={eq === 'b' ? C.rojo : REAL.color2} strokeWidth={r * 0.3} />}
		{n && <text y={-r - 14} fontSize={33} textAnchor="middle" fontFamily="Marca" fontWeight={900} fill={C.oro} stroke="#071230" strokeWidth={9} paintOrder="stroke fill">{n}</text>}
	</g>
);
/** Cancha desde arriba; se ataca hacia la derecha. */
export const Cancha = ({children}: {children: ReactNode}) => (
	<g>
		<rect x={0} y={0} width={900} height={500} rx={22} fill={C.cesped} stroke={C.hueso} strokeWidth={10} />
		{[0, 2, 4].map((i) => <rect key={i} x={8 + i * 148} y={8} width={148} height={484} fill="#fff" opacity=".06" />)}
		<g stroke="#fff" strokeWidth={5} fill="none" opacity=".65"><path d="M893 95 H690 V405 H893 M893 180 H815 V320 H893" /><path d="M690 195 Q635 250 690 305" /></g>
		<path d="M895 205 H930 V295 H895" fill="rgba(255,255,255,.35)" stroke="#fff" strokeWidth={8} />
		{children}
	</g>
);
export type K = [number, number, number];
/** Posición en el segundo t según [segundo, x, y]. */
export const pista = (t: number, k: K[]): [number, number] => {
	for (let i = 1; i < k.length; i++) if (t < k[i][0]) return [tramo(t, k[i - 1][0], k[i][0], k[i - 1][1], k[i][1]), tramo(t, k[i - 1][0], k[i][0], k[i - 1][2], k[i][2])];
	const u = k[k.length - 1];
	return [u[1], u[2]];
};
export const Estela = ({de, a, p, c = C.oro}: {de: [number, number]; a: [number, number]; p: number; c?: string}) => p <= 0 ? null : (
	<path d={`M${de[0]} ${de[1]} L${de[0] + (a[0] - de[0]) * p} ${de[1] + (a[1] - de[1]) * p}`} stroke={c} strokeWidth={9} strokeDasharray="20 13" strokeLinecap="round" opacity=".9" />
);
/** Portería de frente, con red que se mueve al entrar el balón. */
export const Porteria = ({gol}: {gol: number}) => {
	const t = useT(), d = Math.max(0, t - gol);
	const o = d > 0 ? 24 * Math.sin(d * 16) * Math.exp(-d * 3) : 0;
	return <g transform={`translate(${sacudida(t, gol, 9)} 0)`}>
		<rect x={130} y={70} width={640} height={290} fill="#071230" opacity=".35" />
		<g stroke="#dfe7f5" strokeWidth={3.5} opacity=".65" fill="none">{Array.from({length: 17}, (_, i) => <path key={'a' + i} d={`M${130 + i * 40} 70 Q${130 + i * 40 + o} 210 ${130 + i * 40} 360`} />)}{Array.from({length: 8}, (_, i) => <path key={'b' + i} d={`M130 ${80 + i * 40} H770`} />)}</g>
		<path d="M122 366 V62 H778 V366" stroke="#fff" strokeWidth={18} fill="none" strokeLinejoin="round" />
	</g>;
};

/** Recuadro con esquinas redondas que recorta lo que tenga dentro. */
export const Cuadro = ({children}: {children: ReactNode}) => (
	<g>
		<clipPath id="cuadro"><rect width={900} height={500} rx={22} /></clipPath>
		<g clipPath="url(#cuadro)"><rect width={900} height={500} fill="#1D4796" />{children}</g>
		<rect width={900} height={500} rx={22} fill="none" stroke={C.hueso} strokeWidth={10} />
	</g>
);
