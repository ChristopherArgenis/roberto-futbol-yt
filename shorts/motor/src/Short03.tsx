import {Audio} from '@remotion/media';
import type {FC} from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {C, Confeti, FPS, Fondo, Fuente, Lienzo, Oro, Roberto, Subs, T, Titulo, Voz, cuando, fijarTotal, muelle, sacudida, tramo, useT} from './kit';
import voz from './voz-03.json';

const V = voz as Voz[];
const PAUSA = [0.1, 0.25, 0.25, 0.25, 0.25, 0.25, 0.8, 0.7, 0.15];
const largos = V.map((v, i) => Math.round((v.dur + PAUSA[i]) * FPS));
const inicios = largos.map((_, i) => largos.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = largos.reduce((a, b) => a + b, 0);

type P = {v: Voz};
const N = '#0a1431';
/** Equipo, puntos y colores de su ficha (sin escudos), en orden de la tabla. */
const TABLA: [string, number, string, string][] = [
	['Barça', 51, '#14357A', '#C8193F'], ['Real Madrid', 43, '#FFFFFF', '#DCA846'], ['Atlético', 38, '#D2232A', '#FFFFFF'], ['Betis', 31, '#0B9A4A', '#FFFFFF'], ['Sevilla', 29, '#FFFFFF', '#D2232A'],
	['Athletic', 27, '#D2232A', '#FFFFFF'], ['Villarreal', 27, '#FFE14D', '#FFE14D'], ['Real Sociedad', 25, '#FFFFFF', '#2F6BD0'], ['Alavés', 24, '#1F5FBF', '#FFFFFF'], ['Espanyol', 21, '#2F7FD6', '#FFFFFF'],
	['Rayo', 21, '#FFFFFF', '#E0262E'], ['Racing', 21, '#138A4B', '#FFFFFF'], ['Deportivo', 19, '#2F6BD0', '#FFFFFF'], ['Osasuna', 19, '#C31F2E', '#1B2A55'], ['Valencia', 17, '#FFFFFF', '#20242f'],
	['Getafe', 16, '#1E4FA3', '#1E4FA3'], ['Celta', 14, '#8CC8EE', '#FFFFFF'], ['Levante', 13, '#1E4FA3', '#9C1C3B'], ['Elche', 12, '#FFFFFF', '#138A4B'], ['Málaga', 5, '#4FA0DD', '#FFFFFF'],
];
const EXTRA = [1, 2, 3, 8];
const zona = (n: number) => (n <= 4 ? C.cielo : n >= 18 ? C.rojo : '#4A5B85');

const Chapa = ({x, y, r, n}: {x: number; y: number; r: number; n: number}) => {
	const [, , a, b] = TABLA[n - 1];
	return <g transform={`translate(${x} ${y})`}><circle r={r} fill={a} /><path d={`M${-r * 0.4} ${-r * 0.88} V${r * 0.88} M${r * 0.4} ${-r * 0.88} V${r * 0.88}`} stroke={b} strokeWidth={r * 0.36} /><circle r={r} fill="none" stroke={N} strokeWidth={Math.max(3, r * 0.12)} /></g>;
};
/** Fila grande: tapada hasta el segundo a. */
const Fila = ({n, y, h, a, brilla = 99}: {n: number; y: number; h: number; a: number; brilla?: number}) => {
	const t = useT(), p = muelle(t, a, 11), [nom, pts] = TABLA[n - 1], ver = t >= a;
	const luz = t > brilla ? 0.5 + 0.5 * Math.sin((t - brilla) * 11) : 0;
	const s = h * 0.5;
	return <g transform={`translate(450 ${y + h / 2}) scale(${ver ? 0.9 + 0.1 * p : 1})`}>
		<rect x={-440} y={-h / 2 + 5} width={880} height={h - 10} rx={h * 0.22} fill={ver ? C.hueso : 'rgba(255,255,255,.13)'} stroke={luz ? C.oro : ver ? N : 'rgba(255,255,255,.35)'} strokeWidth={luz ? 6 + 8 * luz : 6} strokeDasharray={ver ? undefined : '18 12'} />
		<rect x={-440} y={-h / 2 + 5} width={h * 1.05} height={h - 10} rx={h * 0.22} fill={zona(n)} stroke={N} strokeWidth={ver ? 6 : 0} />
		<T x={-440 + h * 0.525} y={s * 0.36} s={s}>{n}</T>
		{ver ? <>
			<Chapa x={-440 + h * 1.6} y={0} r={h * 0.3} n={n} />
			<T x={-440 + h * 2.08} y={s * 0.36} s={s * (nom.length > 11 ? 0.9 : 1)} c={N} a="start">{nom}</T>
			<T x={422 - h * 0.6} y={s * 0.42} s={h * 0.64} c={n >= 18 ? C.rojo : C.carmesi} a="end">{Math.round(tramo(t, a, a + 0.55) * pts)}</T><T x={422} y={s * 0.36} s={h * 0.25} c={N} a="end">PTS</T>
		</> : <T x={60} y={s * 0.36} s={s} c="rgba(255,255,255,.5)">?</T>}
	</g>;
};
/** Los 20 puestos en dos columnas. tapa=1 los oculta. */
const Todos = ({tapa = 0, marca = [], entra}: {tapa?: number; marca?: [number, number][]; entra?: boolean}) => {
	const t = useT();
	return <g>{TABLA.map(([nom, pts], i) => {
		const n = i + 1, x = i < 10 ? 0 : 458, y = (i % 10) * 51 - 4, m = marca.find((q) => q[0] === n), k = m ? muelle(t, m[1], 9) : 0;
		const ver = tapa < 0.5;
		return <g key={n} transform={`translate(${x} ${y}) translate(0 23) scale(1 ${Math.max(0.05, Math.abs(Math.cos(tapa * Math.PI)))}) translate(0 -23)`} opacity={entra ? tramo(t, i * 0.02, 0.15 + i * 0.02) : 1}>
			<rect width={442} height={46} rx={11} fill={!ver ? 'rgba(255,255,255,.15)' : k > 0 ? C.oro : C.hueso} stroke={N} strokeWidth={4} />
			<rect width={58} height={46} rx={11} fill={zona(n)} stroke={N} strokeWidth={4} /><T x={29} y={34} s={31}>{n}</T>
			{ver ? <><Chapa x={84} y={23} r={15} n={n} /><T x={110} y={35} s={32} c={N} a="start">{nom}</T><T x={428} y={35} s={36} c={n >= 18 ? C.rojo : C.carmesi} a="end">{pts}</T></> : <T x={250} y={35} s={34} c={C.oro}>?</T>}
			{k > 0 && <g transform={`translate(${nom.length > 11 ? 353 : 345} 23) scale(${k * (1 + 0.06 * Math.sin(t * 10))})`}><rect x={-25} y={-20} width={50} height={40} rx={10} fill={C.carmesi} stroke={N} strokeWidth={4} /><T x={0} y={10} s={27}>+1</T></g>}
		</g>;
	})}</g>;
};
const Gancho = () => <Titulo fijo tam={106}>¿CÓMO CERRÓ<br /><Oro>TU EQUIPO?</Oro></Titulo>;
const AFP = () => <Fuente>LaLiga · cierre de 2026 · Fuentes: AFP, elDiario.es</Fuente>;

const E1: FC<P> = ({v}) => {
	const t = useT(), u = cuando(v, 'último'), p = cuando(v, 'primero');
	const q = tramo(t, u, p + 0.2), i = Math.round(19 - q * 19);
	return <>
		<Gancho />
		<Lienzo><Todos tapa={1} />
			{t > u - 0.05 && <rect x={i < 10 ? -3 : 455} y={(i % 10) * 51 - 7} width={448} height={52} rx={13} fill="none" stroke={C.oro} strokeWidth={9} />}
		</Lienzo>
		<Roberto s="r02-c03" a={-1} fijo={t < 0.03} />
	</>;
};
const E2: FC<P> = ({v}) => {
	const t = useT(), g = cuando(v, 'victoria');
	return <>
		<Titulo tam={118}>EN <span style={{color: '#FF4A62'}}>DESCENSO</span></Titulo>
		<Lienzo>
			{[18, 19, 20].map((n, i) => <Fila key={n} n={n} y={i * 143} h={140} a={cuando(v, TABLA[n - 1][0]) - 0.05} />)}
			<g transform={`translate(450 467) scale(${muelle(t, g - 0.25, 9)})`}><rect x={-165} y={-28} width={330} height={56} rx={14} fill={C.carmesi} stroke="#fff" strokeWidth={6} /><T x={0} y={14} s={40}>0 VICTORIAS</T></g>
		</Lienzo>
		<AFP />
		<Roberto s="r01-c05" />
	</>;
};
const E3: FC<P> = ({v}) => {
	const t = useT();
	return <>
		<Titulo tam={98}>SE SALVAN<br /><Oro>POR POCO</Oro></Titulo>
		<Lienzo>
			{[15, 16, 17].map((n, i) => <Fila key={n} n={n} y={i * 145} h={137} a={cuando(v, TABLA[n - 1][0]) - 0.05} />)}
			<path d="M0 452 H900" stroke="#FF4A62" strokeWidth={12} strokeDasharray="30 15" strokeDashoffset={-t * 50} />
			<rect x={310} y={430} width={280} height={54} rx={14} fill={C.rojo} stroke={N} strokeWidth={5} /><T x={450} y={470} s={37}>DESCENSO</T>
		</Lienzo>
		<AFP />
		<Roberto s="r04-c03" />
	</>;
};
const E4: FC<P> = ({v}) => {
	const t = useT(), e = cuando(v, 'triple');
	const a: Record<number, number> = {14: cuando(v, 'Osasuna'), 13: cuando(v, 'Depor'), 12: cuando(v, 'Racing'), 11: cuando(v, 'Rayo'), 10: cuando(v, 'Espanyol')};
	return <>
		{t < e - 0.05 ? <Titulo tam={108}>MEDIA <Oro>TABLA</Oro></Titulo> : <Titulo a={e - 0.05} tam={98}>TRIPLE EMPATE:<br /><Oro>21 PUNTOS</Oro></Titulo>}
		<Lienzo>{[10, 11, 12, 13, 14].map((n, i) => <Fila key={n} n={n} y={i * 99} h={97} a={a[n] - 0.05} brilla={n < 13 ? a[10] + 0.15 : 99} />)}</Lienzo>
		<AFP />
		{t < e ? <Roberto s="r02-c06" /> : <Roberto s="r02-c03" a={e} />}
	</>;
};
const E5: FC<P> = ({v}) => <>
	<Titulo tam={104}>LA PARTE <Oro>ALTA</Oro></Titulo>
	<Lienzo>{[5, 6, 7, 8, 9].map((n, i) => <Fila key={n} n={n} y={i * 99} h={97} a={cuando(v, n === 8 ? 'Sociedad' : TABLA[n - 1][0]) - (n === 8 ? 0.3 : 0.05)} />)}</Lienzo>
	<AFP />
	<Roberto s="r08-c03" />
</>;
const Copa = () => (
	<g stroke={N} strokeWidth={8} strokeLinejoin="round">
		<path d="M-62 -60 C-130 -70 -120 20 -44 22 M62 -60 C130 -70 120 20 44 22" fill="none" stroke={N} strokeWidth={26} /><path d="M-62 -60 C-130 -70 -120 20 -44 22 M62 -60 C130 -70 120 20 44 22" fill="none" stroke={C.oro} strokeWidth={12} />
		<path d="M-70 -84 H70 C70 20 40 48 14 56 V84 H46 V106 H-46 V84 H-14 V56 C-40 48 -70 20 -70 -84Z" fill={C.oro} /><path d="M-44 -66 C-44 -10 -34 14 -22 26" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity=".7" />
	</g>
);
const E6: FC<P> = ({v}) => {
	const t = useT();
	return <>
		<Titulo tam={100}>PUESTOS DE<br /><Oro>CHAMPIONS</Oro></Titulo>
		<Lienzo>
			<g transform={`translate(450 92) scale(${muelle(t, 0.1, 9) * 0.86}) rotate(${4 * Math.sin(t * 5)})`}><Copa /></g>
			{[3, 4].map((n, i) => <Fila key={n} n={n} y={196 + i * 152} h={146} a={cuando(v, TABLA[n - 1][0]) - 0.05} />)}
		</Lienzo>
		<AFP />
		<Roberto s="r02-c06" />
	</>;
};
const E7: FC<P> = ({v}) => {
	const t = useT(), m = cuando(v, 'Madrid') - 0.3, p = cuando(v, 'primero'), b = cuando(v, 'Barça') - 0.05;
	const pod: [number, number, number, number, string][] = [[2, 155, 250, m, '#8FA0C4'], [1, 450, 335, b, C.oro], [3, 745, 185, -1, '#B5703A']];
	return <>
		{t < p - 0.05 ? <Titulo tam={122}>EL <Oro>PODIO</Oro></Titulo> : t < b ? <Titulo a={p - 0.05} tam={130}>Y <Oro>PRIMERO…</Oro></Titulo> : <Titulo a={b} tam={165}><Oro>¡BARÇA!</Oro></Titulo>}
		<Lienzo>
			<g transform={`translate(${sacudida(t, b + 0.1, 9)} 0)`}>
				{pod.map(([n, x, h, a, col]) => {
					const k = t < a ? 0 : muelle(t, a, n === 1 ? 9 : 12), [nom, pts] = TABLA[n - 1];
					return <g key={n} transform={`translate(${x} 0)`}>
						<rect x={-140} y={495 - h} width={280} height={h} rx={16} fill={col} stroke={N} strokeWidth={8} /><rect x={-140} y={495 - h} width={280} height={24} rx={12} fill="#fff" opacity=".35" />
						{k > 0 ? <>
							<T x={0} y={495 - h + 125} s={112} c={N}>{Math.round(tramo(t, a, a + 0.5) * pts)}</T><T x={0} y={495 - h + 168} s={33} c={N}>{nom}</T>
							<g transform={`translate(0 ${495 - h - 62 - (1 - k) * 300})`}><Chapa x={0} y={0} r={54} n={n} /></g>
						</> : <T x={0} y={495 - h + 130} s={120} c="rgba(10,20,49,.45)">?</T>}
					</g>;
				})}
			</g>
		</Lienzo>
		<Confeti a={b + 0.1} />
		<AFP />
		{t < b ? <Roberto s="r02-c03" /> : <Roberto s="r01-c04" a={b} />}
	</>;
};
const E8: FC<P> = ({v}) => {
	const e = cuando(v, 'esos'), a = cuando(v, 'Atlético'), s = cuando(v, 'Sociedad') - 0.2;
	const at: Record<number, number> = {1: e, 2: e + 0.2, 3: a, 8: s};
	return <>
		<Titulo tam={80}>LLEVAN <Oro>18 PARTIDOS</Oro><br />EL RESTO, 17</Titulo>
		<Lienzo><Todos entra marca={EXTRA.map((n) => [n, at[n]])} /></Lienzo>
		<Fuente>Jornada 23 adelantada por la Supercopa · Fuente: LaLiga</Fuente>
		<Roberto s="r08-c03" />
	</>;
};
const E9: FC<P> = ({v}) => {
	const t = useT(), f = v.dur + PAUSA[8], g = tramo(t, f - 0.45, f - 0.12);
	return <>
		{g < 0.5 ? <Titulo fijo tam={100}>LA TABLA<br /><Oro>COMPLETA</Oro></Titulo> : <Gancho />}
		<Lienzo><Todos tapa={g} /></Lienzo>
		{g < 0.5 ? <Roberto s="r02-c06" a={-1} /> : <Roberto s="r02-c03" a={-1} />}
	</>;
};

const ESC = [E1, E2, E3, E4, E5, E6, E7, E8, E9];
const SFX: [number, string, string, number, number][] = [
	// escena, palabra, efecto, volumen, desfase
	...(([[1, ['Málaga', 'Elche', 'Levante']], [2, ['Celta', 'Getafe', 'Valencia']], [3, ['Osasuna', 'Depor', 'Racing', 'Rayo', 'Espanyol']], [4, ['Alavés', 'Sociedad', 'Villarreal', 'Athletic', 'Sevilla']], [5, ['Betis', 'Atlético']], [6, ['Madrid']]] as [number, string[]][]).flatMap(([e, w]) => w.map((x): [number, string, string, number, number] => [e, x, 'pop', 0.3, -0.05]))),
	[1, 'victoria', 'error', 0.2, -0.2], [3, 'triple', 'ding', 0.25, 0], [5, 'Champions', 'ding', 0.25, 0], [6, 'Barça', 'publico', 0.6, -0.05], [7, 'esos', 'pop', 0.3, 0], [7, 'esos', 'pop', 0.3, 0.2], [7, 'Atlético', 'pop', 0.3, 0], [7, 'Sociedad', 'pop', 0.3, -0.2],
];

export const Short03 = () => {
	fijarTotal(TOTAL);
	return (
		<AbsoluteFill style={{background: C.noche}}>
			<Fondo />
			{ESC.map((E, i) => (
				<Sequence key={i} from={inicios[i]} durationInFrames={largos[i]} premountFor={i ? 20 : 0}>
					<E v={V[i]} />
					<Subs v={V[i]} />
					<Audio src={staticFile(`voz/03/${i + 1}.wav`)} />
				</Sequence>
			))}
			{inicios.slice(1).map((f) => <Sequence key={f} from={f - 6} layout="none"><Audio src={staticFile('audio/whoosh.wav')} volume={0.22} /></Sequence>)}
			{SFX.map(([e, w, a, vol, d], i) => <Sequence key={i} from={Math.round(inicios[e] + (cuando(V[e], w) + d) * FPS)} layout="none"><Audio src={staticFile(`audio/${a}.wav`)} volume={vol} /></Sequence>)}
			<Audio src={staticFile('audio/musica.wav')} loop volume={0.13} />
		</AbsoluteFill>
	);
};
