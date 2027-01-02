import {Audio} from '@remotion/media';
import type {FC} from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {Balon, C, Confeti, FPS, Fondo, Fuente, Lienzo, Oro, Roberto, Subs, T, Titulo, Voz, cuando, fijarTotal, muelle, tramo, useT} from './kit';
import {N, Placa} from './futbol';
import {GENTE, Persona, Quien, celebra, quieto} from './persona';
import voz from './voz-06.json';

const V = voz as Voz[];
const PAUSA = [0.45, 0.35, 0.4, 0.4, 0.45, 0.45, 0.45, 0.7, 0];
const largos = V.map((v, i) => Math.round((v.dur + PAUSA[i]) * FPS));
const inicios = largos.map((_, i) => largos.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = largos.reduce((a, b) => a + b, 0);
type P = {v: Voz};
const AFP = 'LaLiga 2026/27, al cierre de 2026 · Fuente: AFP';

/** Goles de cada equipo tras la jornada 17: los diez con menos de 24. */
const EQ: [string, number][] = [['LEVANTE', 22], ['RAYO', 21], ['DEPOR', 20], ['ESPANYOL', 19], ['OSASUNA', 18], ['ELCHE', 17], ['VALENCIA', 15], ['MÁLAGA', 15], ['CELTA', 14], ['GETAFE', 9]];
const X0 = 445, U = 17;
const Gancho = () => <Titulo fijo tam={108}><Oro>24 GOLES</Oro><br />¡ÉL SOLO!</Titulo>;
const Portada = () => {
	const t = useT();
	return <Lienzo>
		{EQ.map(([n, g], i) => { const y = 6 + i * 46; return <g key={n}><T x={X0 - 14} y={y + 31} s={31} a="end">{n}</T><rect x={X0} y={y} width={g * U} height={38} rx={8} fill={i % 2 ? C.rojo : C.cielo} stroke={N} strokeWidth={4} /><T x={X0 + g * U - 12} y={y + 31} s={31} a="end">{g}</T></g>; })}
		<path d={`M${X0 + 24 * U} -6 V470`} stroke={C.oro} strokeWidth={9} strokeDasharray="18 11" strokeDashoffset={-t * 40} />
		<g transform={`translate(${X0 + 24 * U} 486) scale(${1 + 0.05 * Math.sin(t * 8)})`}><Placa x={-10} y={0} w={96} s={46} fondo={C.oro} c={N}>24</Placa></g>
		<Persona q="raphinha" x={118} y={478} k={0.98} pose={celebra(t)} />
		<Placa x={118} y={494} w={226} s={36}>RAPHINHA</Placa>
	</Lienzo>;
};
const E1: FC<P> = () => <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} fijo={useT() < 0.03} /></>;

const E2: FC<P> = () => {
	const t = useT();
	return <>
		<Titulo tam={112}><Oro>GOLEADORES</Oro><br />DE LALIGA</Titulo>
		<Lienzo>
			{([['zabiri', 150, 110, 3], ['mbappe', 750, 150, 2], ['raphinha', 450, 205, 1]] as [Quien, number, number, number][]).map(([q, x, h, p], i) => <g key={q} transform={`translate(0 ${(1 - muelle(t, i * 0.14, 12)) * 560})`}>
				<g style={{filter: 'brightness(0)'}} opacity={0.6}><Persona q={q} x={x} y={484 - h} k={0.6} pose={quieto(t + i)} /></g>
				<T x={x} y={484 - h - 110} s={110} c={C.oro}>?</T>
				<rect x={x - 140} y={484 - h} width={280} height={h} rx={12} fill={p === 1 ? C.oro : p === 2 ? '#C6CEDB' : '#C98A4B'} stroke={N} strokeWidth={7} /><T x={x} y={484 - h / 2 + 26} s={74} c={N}>{p}</T>
			</g>)}
		</Lienzo>
		<Fuente>{AFP}</Fuente>
		<Roberto s="r02-c06" />
	</>;
};
/** Varios empatados, con su equipo. */
const Grupo = ({js, xs, k = 0.8, a}: {js: [Quien, string, number][]; xs: number[]; k?: number; a: number}) => {
	const t = useT();
	return <>{js.map(([q, eq, ap], i) => t < ap - 0.12 ? <g key={q} style={{filter: 'brightness(0)'}} opacity={0.5 * tramo(t, a, a + 0.15)}><Persona q={q} x={xs[i]} y={404} k={k} pose={quieto(t + i)} /></g> : <g key={q}>
		<Persona q={q} x={xs[i]} y={404} k={k} pose={t < ap + 0.9 ? celebra(t) : quieto(t + i)} />
		<Placa x={xs[i]} y={428} w={Math.max(210, GENTE[q].nombre.length * 21 + 46)} s={33}>{GENTE[q].nombre}</Placa><T x={xs[i]} y={488} s={31} c={C.oro}>{eq}</T>
	</g>)}</>;
};
const E3: FC<P> = ({v}) => {
	const t = useT(), m = cuando(v, '9') - 0.2;
	return <>
		{t < m ? <Titulo tam={165}><Oro>8</Oro> GOLES</Titulo> : <Titulo a={m} tam={165}><Oro>9</Oro> GOLES</Titulo>}
		<Lienzo>{t < m ? <Grupo a={0} xs={[150, 450, 750]} js={[['boye', 'ALAVÉS', cuando(v, 'Boyé')], ['grimaldo', 'ATLÉTICO', cuando(v, 'Grimaldo')], ['mikautadze', 'VILLARREAL', cuando(v, 'Mikautadze')]]} /> : <Grupo a={m} xs={[260, 640]} k={0.86} js={[['robertof', 'ESPANYOL', cuando(v, 'Roberto')], ['nino', 'MÁLAGA', cuando(v, 'Niño')]]} />}</Lienzo>
		<Fuente>{AFP}</Fuente>
		<Roberto s="r08-c03" />
	</>;
};
const E4: FC<P> = ({v}) => <>
	<Titulo tam={165}><Oro>10</Oro> GOLES</Titulo>
	<Lienzo><Grupo a={0} xs={[260, 640]} k={0.86} js={[['budimir', 'OSASUNA', cuando(v, 'Budimir')], ['fermin', 'BARÇA', cuando(v, 'Fermín')]]} /></Lienzo>
	<Fuente>{AFP}</Fuente>
	<Roberto s="r02-c06" />
</>;
/** Un goleador con sus goles en balones. */
const Solo = ({q, n, a, col, triste}: {q: Quien; n: number; a: number; col: number; triste?: boolean}) => {
	const t = useT(), paso = 0.55 / n, filas = Math.ceil(n / col), e = Math.min(560 / col, 380 / filas, 112), x0 = 600 - ((col - 1) * e) / 2, y0 = 205 - ((filas - 1) * e) / 2;
	const van = Math.min(n, Math.max(0, Math.floor((t - a) / paso) + 1));
	return <>
		<g transform={`translate(${(1 - muelle(t, 0, 12)) * -420} 0)`}><Persona q={q} x={150} y={452} k={0.95} pose={triste ? {...quieto(t), cara: 'triste'} : t < a ? quieto(t) : celebra(t)} /><Placa x={150} y={462} w={Math.max(230, GENTE[q].nombre.length * 23 + 50)} s={38}>{GENTE[q].nombre}</Placa></g>
		{Array.from({length: n}, (_, i) => { const k = muelle(t, a + i * paso, 9); return t > a + i * paso ? <g key={i} transform={`translate(${x0 + (i % col) * e} ${y0 + Math.floor(i / col) * e}) scale(${k})`}><Balon x={0} y={0} r={e * 0.42} g={t * 50 + i * 25} /></g> : null; })}
		{van === 0 && <g transform={`translate(600 200) rotate(${Math.sin(t * 6) * 6}) scale(${muelle(t, 0.1, 9)})`}><T x={0} y={105} s={300} c={C.oro}>?</T></g>}
		{van > 0 && <g transform={`translate(600 452) scale(${1 + 0.15 * (1 - muelle(t, a + 0.55, 8))})`}><Placa x={0} y={0} w={320} s={52} fondo={C.oro} c={N}>{van} GOLES</Placa></g>}
	</>;
};
const E5: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '12') - 0.05, l = cuando(v, 'lesionó') - 0.05;
	return <>
		{t < l ? <Titulo tam={130}><Oro>4.º</Oro> LUGAR</Titulo> : <Titulo a={l} tam={112}><span style={{color: '#FF4A62'}}>LESIÓN</span> 2 DIC</Titulo>}
		<Lienzo><Solo q="lamine" n={12} a={a} col={4} triste={t > l} />
			<g transform={`translate(262 72) scale(${muelle(t, l, 8)})`}><circle r={50} fill="#fff" stroke={N} strokeWidth={7} /><path d="M-12 -31 H12 V-12 H31 V12 H12 V31 H-12 V12 H-31 V-12 H-12Z" fill={C.rojo} /></g>
		</Lienzo>
		<Fuente>{t < l ? AFP : 'Fuentes: AFP, Soy Fútbol'}</Fuente>
		{t < l ? <Roberto s="r02-c06" /> : <Roberto s="r01-c05" a={l} />}
	</>;
};
const E6: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '13') - 0.05, d = cuando(v, 'sueña') - 0.05;
	return <>
		{t < d ? <Titulo tam={130}><Oro>3.º</Oro> LUGAR</Titulo> : <Titulo a={d} tam={112}>SUEÑA CON<br /><Oro>EL BARÇA</Oro></Titulo>}
		<Lienzo>{t < d ? <Solo q="zabiri" n={13} a={a} col={5} /> : <>
			<Persona q="zabiri" x={150} y={452} k={0.95} pose={quieto(t)} /><Placa x={150} y={462} w={230} s={38}>ZABIRI</Placa>
			{[[255, 150, 14], [302, 122, 22]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * muelle(t, d + i * 0.08, 10)} fill={C.hueso} stroke={N} strokeWidth={6} />)}
			<g transform={`translate(600 220) scale(${muelle(t, d + 0.15, 10)}) rotate(${Math.sin(t * 3) * 2})`}>
				<path d="M-200 60 Q-270 10 -210 -60 Q-210 -150 -110 -140 Q-50 -215 40 -165 Q140 -200 180 -110 Q260 -70 220 20 Q240 120 140 125 Q80 190 0 145 Q-90 190 -140 120 Q-210 130 -200 60Z" fill={C.hueso} stroke={N} strokeWidth={8} />
				<clipPath id="cam"><path d="M-40 -105 Q0 -75 40 -105 L115 -70 L90 0 L66 -12 V110 H-66 V-12 L-90 0 L-115 -70Z" /></clipPath>
				<g clipPath="url(#cam)"><rect x={-120} y={-110} width={240} height={230} fill="#163C86" />{[-54, -12, 30].map((x) => <rect key={x} x={x} y={-110} width={24} height={230} fill="#A3123A" />)}</g>
				<path d="M-40 -105 Q0 -75 40 -105 L115 -70 L90 0 L66 -12 V110 H-66 V-12 L-90 0 L-115 -70Z" fill="none" stroke={N} strokeWidth={8} strokeLinejoin="round" />
			</g>
		</>}</Lienzo>
		<Fuente>{t < d ? AFP : 'Lo dijo en una entrevista · Fuente: Yahoo Sports'}</Fuente>
		{t < d ? <Roberto s="r02-c03" /> : <Roberto s="r04-c03" a={d} />}
	</>;
};
const E7: FC<P> = ({v}) => <>
	<Titulo tam={130}><Oro>2.º</Oro> LUGAR</Titulo>
	<Lienzo><Solo q="mbappe" n={17} a={cuando(v, '17') - 0.05} col={6} /></Lienzo>
	<Fuente>{AFP}</Fuente>
	<Roberto s="r02-c03" />
</>;
const E8: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '24') - 0.05, d = cuando(v, 'Siete') - 0.05;
	return <>
		{t < d ? <Titulo tam={130}><Oro>¡PRIMERO!</Oro></Titulo> : <Titulo a={d} tam={112}><Oro>+7</Oro> QUE MBAPPÉ</Titulo>}
		<Lienzo><Solo q="raphinha" n={24} a={a} col={6} /></Lienzo>
		<Confeti a={a + 0.4} />
		<Fuente>{AFP}</Fuente>
		{t < a ? <Roberto s="r02-c06" /> : <Roberto s="r01-c04" a={a} />}
	</>;
};
const E9: FC<P> = ({v}) => {
	const t = useT(), g = cuando(v, 'Nueve') - 0.05, r = cuando(v, 'todo') - 0.05, e = cuando(v, 'que') - 0.02;
	if (t >= e) return <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} /></>;
	const b = (x: number, n: number, k: number, c: string) => <g><rect x={x - 90} y={430 - n * 15.5 * k} width={180} height={n * 15.5 * k} rx={12} fill={c} stroke={N} strokeWidth={7} />{k > 0.05 && <T x={x} y={430 - n * 15.5 * k + 78} s={80} c={N}>{Math.round(n * Math.min(1, k))}</T>}</g>;
	return <>
		<Titulo tam={112}>¿Y EL <Oro>GETAFE</Oro>?</Titulo>
		<Lienzo>
			{b(215, 9, muelle(t, g, 12), '#4C8DF0')}{b(665, 24, muelle(t, r, 12), C.oro)}
			<path d="M0 430 H900" stroke={C.hueso} strokeWidth={6} />
			<Placa x={215} y={462} w={350} s={36} fondo="#1C50B5">TODO EL GETAFE</Placa><Placa x={665} y={462} w={350} s={36}>RAPHINHA SOLO</Placa>
			<g transform={`translate(0 ${-9 * 15.5 * muelle(t, g, 12)})`}>{[-62, 0, 62].map((d, i) => <g key={d} style={{filter: 'brightness(0)'}} opacity={0.55}><Persona q="perico1" x={215 + d} y={428} k={0.36} pose={quieto(t + i)} /></g>)}</g>
			<T x={440} y={250} s={70} c={C.oro}>VS</T>
		</Lienzo>
		<Fuente>LaLiga, al cierre de 2026 · Fuentes: El Gol Digital, AFP</Fuente>
		<Roberto s="r01-c01" />
	</>;
};

const ESC = [E1, E2, E3, E4, E5, E6, E7, E8, E9];
const s = (e: number, w: string, d = 0) => inicios[e] / FPS + cuando(V[e], w) + d;
const SFX: [number, string, string, number, number][] = [
	[0, 'solo', 'ding', 0.25, 0], [1, 'goleadores', 'pop', 0.35, 0], [2, 'Boyé', 'pop', 0.3, 0], [2, 'Roberto', 'pop', 0.3, 0], [3, 'Budimir', 'pop', 0.3, 0], [4, '12', 'publico', 0.35, 0], [4, 'lesionó', 'error', 0.25, 0],
	[5, '13', 'publico', 0.35, 0], [5, 'sueña', 'ding', 0.3, 0], [6, '17', 'publico', 0.35, 0], [7, '24', 'publico', 0.6, 0], [7, 'Siete', 'ding', 0.25, 0], [8, 'Nueve', 'pop', 0.4, 0], [8, 'todo', 'ding', 0.25, 0],
];
export const Short06 = () => {
	fijarTotal(TOTAL);
	return (
		<AbsoluteFill style={{background: C.noche}}>
			<Fondo />
			{ESC.map((E, i) => (
				<Sequence key={i} from={inicios[i]} durationInFrames={largos[i]} premountFor={i ? 20 : 0}>
					<E v={V[i]} />
					<Subs v={V[i]} />
					<Audio src={staticFile(`voz/06/${i + 1}.wav`)} />
				</Sequence>
			))}
			{inicios.slice(1).map((f) => <Sequence key={f} from={f - 6} layout="none"><Audio src={staticFile('audio/whoosh.wav')} volume={0.22} /></Sequence>)}
			{SFX.map(([e, w, a, vol, d], i) => <Sequence key={i} from={Math.round(s(e, w, d) * FPS)} layout="none"><Audio src={staticFile(`audio/${a}.wav`)} volume={vol} /></Sequence>)}
			<Audio src={staticFile('audio/musica.wav')} loop volume={0.12} />
		</AbsoluteFill>
	);
};
