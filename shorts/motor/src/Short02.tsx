import {Audio} from '@remotion/media';
import type {FC, ReactNode} from 'react';
import {AbsoluteFill, Sequence, random, staticFile} from 'remotion';
import {Balon, C, FPS, Fondo, Fuente, Jugador, Lienzo, Oro, Roberto, Subs, T, Titulo, Voz, cuando, fijarTotal, muelle, sacudida, tramo, useT} from './kit';
import voz from './voz-02.json';

const V = voz as Voz[];
const PAUSA = [0.15, 0.1, 0.55, 0.5, 0.3, 0.2, 0.6, 0.2, 0];
const largos = V.map((v, i) => Math.round((v.dur + PAUSA[i]) * FPS));
const inicios = largos.map((_, i) => largos.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = largos.reduce((a, b) => a + b, 0);

type P = {v: Voz};
const N = '#0a1431';
const REAL = {color1: '#F4F6FB', color2: '#2F6BD0'};
const PORTERO = {color1: '#E9B93B', color2: '#E9B93B'};

/* ---------- piezas ---------- */
const PIEL = ['#EDAE89', '#8D5636', '#C98A5E', '#F2C29F', '#6E4028'];
const PELO = ['#4E2919', '#17110f', '#2b1a12', '#B9853F', '#17110f'];
const tono = (i: number) => ({piel: PIEL[(i * 3) % 5], pelo: PELO[(i * 3) % 5]});

const Placa = ({x, y, w, children, fondo = C.carmesi, c = C.hueso, s = 38}: {x: number; y: number; w: number; children: ReactNode; fondo?: string; c?: string; s?: number}) => (
	<g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.45} fill={fondo} stroke={N} strokeWidth={6} /><T x={0} y={s * 0.36} s={s} c={c}>{children}</T></g>
);
const Marcador = ({a, b, y = 30, n}: {a: number; b: number; y?: number; n: number}) => (
	<g transform={`translate(450 ${y}) scale(${muelle(useT(), a, 10)})`}>
		<rect x={-330} y={-46} width={660} height={92} rx={20} fill="#071230" stroke={C.oro} strokeWidth={7} /><T x={0} y={17} s={48}>BARÇA {n} – {b} R. SOCIEDAD</T>
	</g>
);
const Ficha = ({x, y, eq = 'b', n, r = 27, o = 1}: {x: number; y: number; eq?: 'b' | 'r' | 'p'; n?: string; r?: number; o?: number}) => (
	<g transform={`translate(${x} ${y})`} opacity={o}>
		<ellipse cy={r * 0.9} rx={r} ry={r * 0.35} fill="#000" opacity=".25" />
		<circle r={r} fill={eq === 'b' ? C.azul : eq === 'r' ? REAL.color1 : PORTERO.color1} stroke={eq === 'b' ? '#fff' : N} strokeWidth={5} />
		{eq !== 'p' && <path d={`M${-r * 0.36} ${-r * 0.82} V${r * 0.82} M${r * 0.36} ${-r * 0.82} V${r * 0.82}`} stroke={eq === 'b' ? C.rojo : REAL.color2} strokeWidth={r * 0.3} />}
		{n && <text y={-r - 14} fontSize={33} textAnchor="middle" fontFamily="Marca" fontWeight={900} fill={C.oro} stroke="#071230" strokeWidth={9} paintOrder="stroke fill">{n}</text>}
	</g>
);
/** Cancha desde arriba; se ataca hacia la derecha. */
const Cancha = ({children}: {children: ReactNode}) => (
	<g>
		<rect x={0} y={0} width={900} height={500} rx={22} fill={C.cesped} stroke={C.hueso} strokeWidth={10} />
		{[0, 2, 4].map((i) => <rect key={i} x={8 + i * 148} y={8} width={148} height={484} fill="#fff" opacity=".06" />)}
		<g stroke="#fff" strokeWidth={5} fill="none" opacity=".65"><path d="M893 95 H690 V405 H893 M893 180 H815 V320 H893" /><path d="M690 195 Q635 250 690 305" /></g>
		<path d="M895 205 H930 V295 H895" fill="rgba(255,255,255,.35)" stroke="#fff" strokeWidth={8} />
		{children}
	</g>
);
type K = [number, number, number];
/** Posición en el segundo t según [segundo, x, y]. */
const pista = (t: number, k: K[]): [number, number] => {
	for (let i = 1; i < k.length; i++) if (t < k[i][0]) return [tramo(t, k[i - 1][0], k[i][0], k[i - 1][1], k[i][1]), tramo(t, k[i - 1][0], k[i][0], k[i - 1][2], k[i][2])];
	const u = k[k.length - 1];
	return [u[1], u[2]];
};
const Estela = ({de, a, p, c = C.oro}: {de: [number, number]; a: [number, number]; p: number; c?: string}) => p <= 0 ? null : (
	<path d={`M${de[0]} ${de[1]} L${de[0] + (a[0] - de[0]) * p} ${de[1] + (a[1] - de[1]) * p}`} stroke={c} strokeWidth={9} strokeDasharray="20 13" strokeLinecap="round" opacity=".9" />
);
const Confeti = ({a}: {a: number}) => {
	const t = useT() - a;
	if (t < 0) return null;
	return <svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: 80}, (_, i) => {
		const q = random('a' + i) * 6.28, s = 350 + random('s' + i) * 900, e = 1 - Math.exp(-t * 2);
		return <rect key={i} width={16} height={26} rx={3} fill={[C.oro, C.rojo, C.cielo, C.hueso][i % 4]} transform={`translate(${540 + Math.cos(q) * s * e * 0.9} ${760 + Math.sin(q) * s * e + t * t * 300}) rotate(${t * 400 + i * 40})`} />;
	})}</svg>;
};
/** Portería de frente, con red que se mueve al entrar el balón. */
const Porteria = ({gol}: {gol: number}) => {
	const t = useT(), d = Math.max(0, t - gol);
	const o = d > 0 ? 24 * Math.sin(d * 16) * Math.exp(-d * 3) : 0;
	return <g transform={`translate(${sacudida(t, gol, 9)} 0)`}>
		<rect x={130} y={70} width={640} height={290} fill="#071230" opacity=".35" />
		<g stroke="#dfe7f5" strokeWidth={3.5} opacity=".65" fill="none">{Array.from({length: 17}, (_, i) => <path key={'a' + i} d={`M${130 + i * 40} 70 Q${130 + i * 40 + o} 210 ${130 + i * 40} 360`} />)}{Array.from({length: 8}, (_, i) => <path key={'b' + i} d={`M130 ${80 + i * 40} H770`} />)}</g>
		<path d="M122 366 V62 H778 V366" stroke="#fff" strokeWidth={18} fill="none" strokeLinejoin="round" />
	</g>;
};

/** Recuadro con esquinas redondas que recorta lo que tenga dentro. */
const Cuadro = ({children}: {children: ReactNode}) => (
	<g>
		<clipPath id="cuadro"><rect width={900} height={500} rx={22} /></clipPath>
		<g clipPath="url(#cuadro)"><rect width={900} height={500} fill="#1D4796" />{children}</g>
		<rect width={900} height={500} rx={22} fill="none" stroke={C.hueso} strokeWidth={10} />
	</g>
);

/* ---------- escenas ---------- */
const Gancho = () => <Titulo fijo tam={124}>CON <Oro>10</Oro>…<br />¿Y <Oro>3-0</Oro>?</Titulo>;
const sitio = (i: number): [number, number] => i < 5 ? [130 + i * 160, 262] : [60 + (i - 5) * 156, 482];
const Once = ({fuera = 99, salto = 99}: {fuera?: number; salto?: number}) => {
	const t = useT(), f = tramo(t, fuera, fuera + 0.35);
	return <g>
		{Array.from({length: 11}, (_, i) => {
			const [x, y] = sitio(i), ex = i === 7;
			const s = t > salto ? Math.abs(Math.sin((t - salto) * 9 - i * 0.5)) * 34 : 0;
			return ex
				? <g key={i} transform={`translate(${x} ${y + f * 120}) scale(.53)`} opacity={1 - f}><ellipse cy={-200} rx={150} ry={250} fill={C.rojo} opacity=".5" /><Jugador x={0} y={0} triste {...tono(i)} /></g>
				: <Jugador key={i} x={x} y={y - s} k={0.53} brazos={t > salto ? 0.9 : 0} {...tono(i)} />;
		})}
		<g opacity={1 - tramo(t, fuera + 0.5, fuera + 0.8)} transform={`translate(${sitio(7)[0] + 62} ${sitio(7)[1] - 215}) rotate(12) scale(${1 + 0.25 * Math.max(0, Math.sin(f * Math.PI))})`}><rect x={-32} y={-46} width={64} height={92} rx={9} fill="#E3122F" stroke="#fff" strokeWidth={6} /></g>
	</g>;
};
const E1: FC<P> = ({v}) => <>
	<Gancho />
	<Lienzo><Once fuera={cuando(v, 'diez') - 0.05} salto={cuando(v, '3-0') - 0.1} /></Lienzo>
	<Roberto s="r02-c03" fijo={useT() < 0.03} a={-1} />
</>;

const E2: FC<P> = ({v}) => {
	const t = useT(), e = cuando(v, 'empezó'), r = cuando(v, 'rapidísimo');
	const seg = Math.floor(tramo(t, e, v.dur) * 34);
	return <>
		<Titulo tam={92}>BARÇA <Oro>vs</Oro><br />REAL SOCIEDAD</Titulo>
		<Lienzo>
			<g transform={`translate(${-(1 - muelle(t, 0, 13)) * 400} 0)`}><Jugador x={150} y={475} brazos={0.1 * Math.sin(t * 9)} /></g>
			<g transform={`translate(${(1 - muelle(t, 0.1, 13)) * 400} 0)`}><Jugador x={750} y={475} {...REAL} {...tono(2)} brazos={0.1 * Math.cos(t * 9)} /></g>
			<Balon x={450} y={430 - Math.abs(Math.sin(t * 6)) * 40} g={t * 200} r={44} />
			<g transform={`translate(450 185) scale(${muelle(t, e - 0.2, 10) * (1 + (t > r ? 0.05 * Math.sin(t * 30) : 0))})`}>
				<rect x={-26} y={-172} width={52} height={40} rx={8} fill={C.oro} stroke={N} strokeWidth={6} />
				<circle r={138} fill={C.hueso} stroke={N} strokeWidth={9} /><circle r={116} fill="none" stroke={C.carmesi} strokeWidth={12} strokeDasharray={`${(seg / 60) * 729} 729`} transform="rotate(-90)" />
				<T x={0} y={27} s={78} c={N}>0:{String(seg).padStart(2, '0')}</T>
			</g>
		</Lienzo>
		<Fuente>LaLiga · 19 dic 2026 · Spotify Camp Nou</Fuente>
		<Roberto s="r02-c06" />
	</>;
};

const E3: FC<P> = ({v}) => {
	const t = useT();
	const f = cuando(v, 'filtra'), ro = cuando(v, 'Rodri'), ce = cuando(v, 'cede'), g = cuando(v, 'revienta') + 0.1;
	const A: [number, number] = [215, 345], R: [number, number] = [640, 190], H: [number, number] = [665, 330];
	const rodri = pista(t, [[f - 0.1, 330, 150], [ro + 0.1, R[0] - 30, R[1] - 8]]);
	const raph = pista(t, [[f, 400, 420], [g - 0.3, H[0] - 30, H[1]]]);
	const b = pista(t, [[f, A[0] + 32, A[1]], [ro + 0.15, ...R], [ce, ...R], [ce + 0.35, ...H], [g - 0.25, ...H], [g, 905, 268]]);
	const def: [number, number, number, number][] = [[520, 90, 600, 110], [500, 265, 585, 262], [530, 410, 610, 420], [420, 300, 520, 330]];
	const q = tramo(t, f, g);
	return <>
		{t < g ? <Titulo tam={150}><Oro>0:34</Oro></Titulo> : <Titulo a={g} tam={150}><Oro>¡GOOOL!</Oro></Titulo>}
		<Lienzo>
			<Cancha>
				<Estela de={A} a={R} p={tramo(t, f, ro + 0.15)} /><Estela de={R} a={H} p={tramo(t, ce, ce + 0.35)} /><Estela de={H} a={[905, 268]} p={tramo(t, g - 0.25, g)} c="#fff" />
				{def.map(([x, y, u, w], i) => <Ficha key={i} eq="r" x={x + (u - x) * q} y={y + (w - y) * q} />)}
				<Ficha eq="p" x={850} y={tramo(t, ce, g, 235, 222)} />
				<Ficha x={A[0]} y={A[1]} n={t > cuando(v, 'Adeyemi') - 0.1 ? 'ADEYEMI' : undefined} /><Ficha x={rodri[0]} y={rodri[1]} n={t > ro - 0.1 ? 'RODRI' : undefined} /><Ficha x={raph[0]} y={raph[1]} n={t > cuando(v, 'Raphinha') - 0.1 ? 'RAPHINHA' : undefined} />
				<Balon x={b[0]} y={b[1]} r={17} g={t * 500} />
			</Cancha>
			<Marcador a={g + 0.1} n={1} b={0} />
		</Lienzo>
		<Confeti a={g} />
		<Fuente>Recreación aproximada · Fuente: AP</Fuente>
		{t < g ? <Roberto s="r02-c06" a={-1} /> : <Roberto s="r01-c04" a={g} />}
	</>;
};

const E4: FC<P> = ({v}) => {
	const t = useT(), g = cuando(v, 'gol') + 0.05, d = g - 0.55, q = tramo(t, d, g), tras = Math.max(0, t - g);
	const ra = cuando(v, 'Raphinha');
	return <>
		{t < g ? <Titulo tam={118}><Oro>5'</Oro> TIRO LIBRE</Titulo> : <Titulo a={g} tam={132}><Oro>¡OTRO GOL!</Oro></Titulo>}
		<Lienzo>
			<Cuadro>
			<path d="M-60 365 H960 V500 H-60Z" fill={C.cesped} />
			<Porteria gol={g} />
			<g transform={`translate(${tramo(t, d + 0.1, g + 0.1, 0, 90)} 0)`}><Jugador x={500} y={366} k={0.5} {...PORTERO} {...tono(3)} brazos={tramo(t, d + 0.1, g)} /></g>
			{[0, 1, 2, 3].map((i) => <Jugador key={i} x={215 + i * 78} y={440 - Math.sin(tramo(t, d, d + 0.5) * Math.PI) * 26 + (1 - muelle(t, 0.1 + i * 0.08, 12)) * 200} k={0.6} {...REAL} {...tono(i + 1)} />)}
			<path d="M480 462 C470 250 560 90 690 130" fill="none" stroke={C.oro} strokeWidth={9} strokeDasharray="20 13" opacity={tramo(t, ra, ra + 0.3) * (t < g ? 0.8 : 0.35)} />
			<Balon x={(1 - q) ** 3 * 480 + 3 * (1 - q) ** 2 * q * 470 + 3 * (1 - q) * q * q * 560 + q ** 3 * 690} y={(1 - q) ** 3 * 462 + 3 * (1 - q) ** 2 * q * 250 + 3 * (1 - q) * q * q * 90 + q ** 3 * 130 + Math.min(tras * tras * 600, 205)} r={46 - 22 * q} g={q * 700} />
			<g opacity={t < g ? tramo(t, ra - 0.1, ra + 0.1) : 0}><Placa x={700} y={448} w={290} s={42}>RAPHINHA</Placa></g>
			</Cuadro>
			<Marcador a={g + 0.1} n={2} b={0} y={2} />
		</Lienzo>
		<Confeti a={g} />
		<Fuente>Recreación aproximada · Fuente: AP</Fuente>
		{t < g ? <Roberto s="r02-c03" /> : <Roberto s="r01-c01" a={g} />}
	</>;
};

const E5: FC<P> = ({v}) => {
	const t = useT();
	const pa = cuando(v, 'patada'), am = cuando(v, 'amarilla') - 0.05, re = cuando(v, 'revisa'), va = cuando(v, 'VAR'), ro = cuando(v, 'roja') - 0.05;
	const q = tramo(t, 0.9, pa), giro = tramo(t, ro - 0.3, ro + 0.1), roja = giro > 0.5;
	const luz = t > pa && t < pa + 0.3 ? 1 - (t - pa) / 0.3 : 0;
	return <>
		{t < am ? <Titulo tam={150}><Oro>38'</Oro></Titulo> : t < re - 0.1 ? <Titulo a={am} tam={120}><span style={{color: '#FFD21F'}}>AMARILLA…</span></Titulo> : t < ro ? <Titulo a={re - 0.1} tam={110}>REVISIÓN <Oro>VAR</Oro></Titulo> : <Titulo a={ro} tam={170}><span style={{color: '#FF4A62'}}>¡ROJA!</span></Titulo>}
		<Lienzo>
			{t < am ? <g>
				<Jugador x={160 + q * 130} y={440} k={0.95} triste={t > pa} /><Jugador x={740 - q * 130} y={440} k={0.95} {...REAL} triste={t > pa} />
				<Balon x={450} y={200 - Math.sin(tramo(t, 0.3, pa) * Math.PI) * 130} r={38} g={t * 300} />
				<Placa x={235} y={450} w={400} s={38}>GERARD MARTÍN</Placa>
				{t > pa && <g transform={`translate(450 75) scale(${muelle(t, pa, 8) * 0.95})`}><path d={Array.from({length: 20}, (_, i) => `${i ? 'L' : 'M'}${Math.cos(i * 0.314) * (i % 2 ? 135 : 190)} ${Math.sin(i * 0.314) * (i % 2 ? 72 : 104)}`).join('') + 'Z'} fill={C.oro} stroke={N} strokeWidth={8} /><T x={0} y={22} s={62} c={N}>¡FALTA!</T></g>}
			</g> : <g>
				<g transform={`translate(450 245) scale(${muelle(t, re - 0.15, 12)})`}>
					<rect x={-420} y={-235} width={840} height={450} rx={30} fill="#071230" stroke="#8FA0C4" strokeWidth={14} />
					{Array.from({length: 11}, (_, i) => <rect key={i} x={-405} y={-220 + i * 40} width={810} height={3} fill="#fff" opacity=".07" />)}
					<rect x={-405} y={-220 + ((t * 190) % 420)} width={810} height={9} fill={C.cielo} opacity={t < ro ? 0.85 : 0} />
					<path d="M-370 -130 V-190 H-310 M370 -130 V-190 H310 M-370 110 V170 H-310 M370 110 V170 H310" fill="none" stroke={roja ? '#FF4A62' : C.oro} strokeWidth={10} />
					<Placa x={-262} y={-120} w={150} s={50} fondo={t > va ? C.oro : '#33436b'} c={N}>VAR</Placa>
				</g>
				{t > ro && <g transform={`translate(450 245) rotate(${t * 20})`} opacity=".45">{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-38 -420 H38Z" fill="#E3122F" transform={`rotate(${i * 30})`} />)}</g>}
				<g transform={`translate(450 ${245 + (1 - muelle(t, am, 11)) * 320}) rotate(${-7 + sacudida(t, ro, 6)}) scale(${Math.max(0.03, Math.abs(Math.cos(giro * Math.PI)))} 1)`}>
					<rect x={-122} y={-175} width={244} height={350} rx={26} fill={roja ? '#E3122F' : '#FFD21F'} stroke="#fff" strokeWidth={12} /><path d="M-84 120 L40 -140 H84 L-40 140Z" fill="#fff" opacity=".2" />
				</g>
			</g>}
		</Lienzo>
		<div style={{position: 'absolute', inset: 0, background: '#fff', opacity: luz * 0.55}} />
		<Fuente>Fuentes: OKDiario, Goal</Fuente>
		{t < re ? <Roberto s="r01-c05" /> : t < ro ? <Roberto s="r04-c03" a={re} /> : <Roberto s="r02-c03" a={ro} />}
	</>;
};

const B10: K[] = [[60, 250, 0], [190, 90, 0], [180, 200, 0], [180, 310, 0], [330, 150, 0], [320, 330, 0], [470, 70, 0], [480, 250, 0], [470, 430, 0], [600, 190, 0]];
const B10b = [[50, 250], [150, 110], [140, 205], [140, 295], [150, 390], [240, 150], [225, 250], [240, 350], [320, 200], [320, 300]];
const R11 = [[845, 250], [740, 80], [735, 190], [735, 320], [740, 425], [610, 110], [610, 300], [610, 405], [400, 60], [400, 245], [400, 425]];
const E6: FC<P> = ({v}) => {
	const t = useT(), m = cuando(v, 'menos'), tu = cuando(v, 'Tú'), q = tramo(t, tu, v.dur - 0.25);
	return <>
		<Titulo tam={118}><Oro>10</Oro> CONTRA <Oro>11</Oro></Titulo>
		<Lienzo>
			<g transform="translate(0 92) scale(1 .82)">
				<Cancha>
					<g stroke="#fff" strokeWidth={5} fill="none" opacity=".65"><path d="M7 95 H210 V405 H7 M7 180 H85 V320 H7" /></g>
				</Cancha>
			</g>
			{R11.map(([x, y], i) => <Ficha key={i} eq={i ? 'r' : 'p'} x={(x - q * (i > 4 ? 30 : 0)) + 6 * Math.sin(t * 3 + i)} y={92 + y * 0.82 + 5 * Math.cos(t * 2.6 + i)} r={25 * muelle(t, 0.2 + i * 0.04, 11)} />)}
			{B10.map(([x, y], i) => <Ficha key={i} eq={i ? 'b' : 'p'} x={x + (B10b[i][0] - x) * q + 5 * Math.sin(t * 3.3 + i)} y={92 + (y + (B10b[i][1] - y) * q) * 0.82} r={25 * muelle(t, 0.1 + i * 0.04, 11)} />)}
			<g opacity={tramo(t, m - 0.2, m) * (1 - q)} transform="translate(330 297)"><circle r={28} fill="none" stroke="#FF4A62" strokeWidth={6} strokeDasharray="11 8" /><path d="M-13 -13 L13 13 M13 -13 L-13 13" stroke="#FF4A62" strokeWidth={8} strokeLinecap="round" /></g>
			<rect x={0} y={14} width={900} height={50} rx={25} fill="#071230" stroke={C.hueso} strokeWidth={5} />
			<rect x={5} y={19} width={376} height={40} rx={20} fill={C.cielo} /><rect x={386} y={19} width={tramo(t, 0.2, 1.3) * 508} height={40} rx={20} fill={C.rojo} />
			<T x={345} y={51} s={32}>38'</T><T x={855} y={51} s={32}>90'</T><g opacity={tramo(t, 1, 1.3)}><T x={610} y={51} s={31}>CON UNO MENOS</T></g>
			<g transform={`translate(565 300) scale(${muelle(t, tu, 9)})`}><T x={0} y={75} s={230} c={C.oro}>?</T></g>
		</Lienzo>
		<Roberto s="r04-c03" />
	</>;
};

const E7: FC<P> = ({v}) => {
	const t = useT();
	const so = cuando(v, 'soltó') - 0.15, g = cuando(v, 'Golazo'), d = g - 0.5, q = tramo(t, d, g), tras = Math.max(0, t - g);
	const z = 0.62 + 0.43 * tramo(t, d - 0.1, g + 0.05);
	const bx = 430 + 300 * q, by = 560 - 455 * q - Math.sin(q * Math.PI) * 60 + Math.min(tras * tras * 600, 230);
	return <>
		{t < so ? <Titulo tam={118}>ENTRA <Oro>CANCELO</Oro></Titulo> : t < g ? <Titulo a={so} tam={150}><Oro>51'</Oro></Titulo> : <Titulo a={g} tam={150}><Oro>¡GOLAZO!</Oro></Titulo>}
		<Lienzo>
			{t < so ? <g>
				<Jugador x={270} y={475} k={1.05} {...tono(4)} brazos={0.15 * Math.sin(t * 9)} />
				<g transform={`translate(650 245) scale(${muelle(t, 0.2, 11)})`}>
					<rect x={-190} y={-150} width={380} height={300} rx={26} fill="#071230" stroke="#8FA0C4" strokeWidth={12} />
					<path d={`M0 ${-105 + 8 * Math.sin(t * 10)} l58 62 h-34 v58 h-48 v-58 h-34Z`} fill="#37D67A" /><T x={0} y={76} s={50} c="#37D67A">CAMBIO</T><T x={0} y={122} s={36}>AL DESCANSO</T>
				</g>
			</g> : <>
				<Cuadro>
				<path d="M-60 300 H960 V500 H-60Z" fill={C.cesped} />
				<g transform={`translate(${450 * (1 - z)} ${(1 - z) * 260 + 18}) scale(${z})`}>
					<path d="M-500 362 H1400 V900 H-500Z" fill={C.cesped} />
					<g stroke="#fff" strokeWidth={7} fill="none" opacity=".75"><path d="M-400 364 H1300 M30 364 L-60 470 H960 L870 364" /><path d="M330 470 Q450 515 570 470" /></g>
					<Porteria gol={g} />
					<Jugador x={430 + 130 * tramo(t, d + 0.15, g + 0.1)} y={366 - 30 * Math.sin(tramo(t, d + 0.15, g + 0.2) * Math.PI)} k={0.5} {...PORTERO} {...tono(3)} brazos={tramo(t, d + 0.1, g)} />
					<Jugador x={190} y={450} k={0.56} {...REAL} {...tono(1)} /><Jugador x={640} y={440} k={0.56} {...REAL} {...tono(4)} />
					<g opacity={1 - tramo(t, d, d + 0.2)}><Jugador x={350} y={640} k={0.75} {...tono(4)} brazos={0.2} /></g>
					<Balon x={bx} y={by + (t < d ? 50 : 50 * (1 - q))} r={38 - 14 * q} g={t * 600} />
				</g>
				<g opacity={t < g ? muelle(t, so + 0.2) : 0}><Placa x={680} y={446} w={370} s={37}>FUERA DEL ÁREA</Placa></g>
				</Cuadro>
				<Marcador a={g + 0.1} n={3} b={0} y={2} />
			</>}
		</Lienzo>
		<Confeti a={g} />
		<Fuente>Recreación aproximada · Fuente: Win Sports</Fuente>
		{t < g ? <Roberto s="r02-c06" /> : <Roberto s="r01-c04" a={g} />}
	</>;
};

const E8: FC<P> = ({v}) => {
	const t = useT(), r = cuando(v, 'Raphinha') - 0.05, d = cuando(v, 'dos'), a = cuando(v, 'asistencia');
	const m = [d, d + 0.3, a];
	return <>
		{t < r ? <Titulo tam={104}>¿QUIÉN DIO<br /><Oro>EL PASE?</Oro></Titulo> : <Titulo a={r} tam={138}><Oro>RAPHINHA</Oro></Titulo>}
		<Lienzo>
			<g transform={`translate(${tramo(t, r, r + 0.4, 450, 170)} 475)`}>
				<g style={{filter: t < r ? 'brightness(0)' : 'none'}}><Jugador x={0} y={0} k={1.08 + (t > r ? 0.1 * Math.sin(Math.min(1, (t - r) * 3) * Math.PI) : 0)} brazos={tramo(t, r, r + 0.25)} {...tono(4)} /></g>
				{t < r && <T x={0} y={-180} s={190} c={C.oro}>?</T>}
			</g>
			{t > r && m.map((x, i) => {
				const k = muelle(t, x, 9);
				return <g key={i} transform={`translate(${425 + i * 195} 250) scale(${muelle(t, r + 0.1 + i * 0.1, 12)})`}>
					<rect x={-88} y={-150} width={176} height={300} rx={28} fill={k > 0 ? C.hueso : 'rgba(255,255,255,.14)'} stroke={k > 0 ? C.oro : C.hueso} strokeWidth={8} />
					<g transform={`translate(0 -25) scale(${k})`}>{i < 2 ? <Balon x={0} y={0} r={58} g={t * 60} /> : <g><path d="M-58 30 Q0 -75 42 -12" fill="none" stroke={C.carmesi} strokeWidth={16} strokeLinecap="round" /><path d="M62 18 L14 2 L54 -36Z" fill={C.carmesi} /><Balon x={-52} y={34} r={22} /></g>}</g>
					{k > 0 && <T x={0} y={115} s={i < 2 ? 44 : 25} c={N}>{i < 2 ? 'GOL' : 'ASISTENCIA'}</T>}
				</g>;
			})}
		</Lienzo>
		<Fuente>Fuente: Win Sports</Fuente>
		<Roberto s="r08-c03" />
	</>;
};

const E9: FC<P> = ({v}) => {
	const t = useT(), d = cuando(v, 'llegó'), s = cuando(v, 'seguidas'), e = cuando(v, 'eso') - 0.05;
	if (t >= e) return <><Gancho /><Lienzo><Once /></Lienzo><Roberto s="r02-c03" a={-1} /></>;
	return <>
		<Titulo tam={100}><Oro>12 VICTORIAS</Oro><br />SEGUIDAS</Titulo>
		<Lienzo>{Array.from({length: 12}, (_, i) => {
			const k = muelle(t, d + (i * (s - d)) / 11, 9);
			return <g key={i} transform={`translate(${75 + (i % 6) * 150} ${130 + Math.floor(i / 6) * 220})`}>
				<rect x={-64} y={-90} width={128} height={180} rx={22} fill={C.hueso} stroke={N} strokeWidth={7} opacity={0.25 + 0.75 * Math.min(1, k)} />
				<T x={0} y={-32} s={48} c={N}>{i + 1}</T>
				<g transform={`translate(0 34) scale(${k * (i === 11 ? 1.15 : 1)})`}><circle r={40} fill={i === 11 ? C.oro : C.verde} /><path d="M-18 1 L-5 15 L19 -13" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
			</g>;
		})}</Lienzo>
		<Fuente>Todas las competiciones · Fuente: beIN Sports</Fuente>
		<Roberto s="r01-c01" />
	</>;
};

const ESC = [E1, E2, E3, E4, E5, E6, E7, E8, E9];
const SFX: [number, string, string, number, number][] = [
	// escena, palabra, efecto, volumen, desfase
	[0, 'diez', 'error', 0.25, 0], [0, '3-0', 'ding', 0.25, 0], [1, 'empezó', 'silbato', 0.16, 0],
	[2, 'filtra', 'pop', 0.35, 0], [2, 'cede', 'pop', 0.35, 0], [2, 'revienta', 'publico', 0.55, 0.05], [3, 'libre', 'silbato', 0.13, 0.1], [3, 'gol', 'publico', 0.55, 0],
	[4, 'patada', 'silbato', 0.18, 0.1], [4, 'amarilla', 'pop', 0.4, 0], [4, 'VAR', 'ding', 0.2, 0], [4, 'roja', 'reja', 0.4, 0],
	[5, 'menos', 'error', 0.22, 0], [6, 'Golazo', 'publico', 0.6, -0.05], [7, 'Raphinha', 'ding', 0.25, 0], [7, 'dos', 'pop', 0.35, 0], [7, 'dos', 'pop', 0.35, 0.3], [7, 'asistencia', 'pop', 0.35, 0],
	[8, 'seguidas', 'ding', 0.3, 0],
];

export const Short02 = () => {
	fijarTotal(TOTAL);
	return (
		<AbsoluteFill style={{background: C.noche}}>
			<Fondo />
			{ESC.map((E, i) => (
				<Sequence key={i} from={inicios[i]} durationInFrames={largos[i]} premountFor={i ? 20 : 0}>
					<E v={V[i]} />
					<Subs v={V[i]} />
					<Audio src={staticFile(`voz/02/${i + 1}.wav`)} />
				</Sequence>
			))}
			{inicios.slice(1).map((f) => <Sequence key={f} from={f - 6} layout="none"><Audio src={staticFile('audio/whoosh.wav')} volume={0.22} /></Sequence>)}
			{SFX.map(([e, w, a, vol, d], i) => <Sequence key={i} from={Math.round(inicios[e] + (cuando(V[e], w) + d) * FPS)} layout="none"><Audio src={staticFile(`audio/${a}.wav`)} volume={vol} /></Sequence>)}
			<Audio src={staticFile('audio/musica.wav')} loop volume={0.13} />
		</AbsoluteFill>
	);
};
