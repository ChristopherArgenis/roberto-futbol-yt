import {Audio} from '@remotion/media';
import type {FC, ReactNode} from 'react';
import {AbsoluteFill, Sequence, random, staticFile} from 'remotion';
import {Balon, C, FPS, Fondo, Fuente, Jugador, Lienzo, Oro, Pasos, Reja, Roberto, Subs, T, Titulo, Voz, cuando, fijarTotal, muelle, sacudida, tramo, useT} from './kit';
import voz from './voz-01.json';

const V = voz as Voz[];
const PAUSA = [0.1, 0.2, 0.15, 0.2, 0.2, 0.25, 0.2, 0.55, 0];
const largos = V.map((v, i) => Math.round((v.dur + PAUSA[i]) * FPS));
const inicios = largos.map((_, i) => largos.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = largos.reduce((a, b) => a + b, 0);

type P = {v: Voz};
const Gancho = () => <Titulo fijo tam={100}><Oro>55 MILLONES…</Oro><br />¿Y NO JUEGAS?</Titulo>;
const tarjeta = {fill: C.hueso, stroke: '#0a1431', strokeWidth: 7};

const E1: FC<P> = ({v}) => {
	const t = useT();
	const g = cuando(v, 'puedes');
	return <>
		<Gancho />
		<Lienzo>
			<Jugador x={450} y={470} k={1.05} triste={t > g} brazos={0.12 * Math.sin(t * 9) * tramo(t, 0.05, 0.4)} />
			<Reja p={1} dx={sacudida(t, g)} />
		</Lienzo>
		<Roberto s="r02-c03" fijo={t < 0.03} a={-1} />
	</>;
};

const iconos = [
	<g key="1"><circle cx="-8" cy="-8" r="32" fill="none" stroke={C.azul} strokeWidth="12" /><path d="M16 16 L42 42" stroke={C.azul} strokeWidth="16" strokeLinecap="round" /></g>,
	<g key="2"><circle r="44" fill={C.oro} stroke="#0a1431" strokeWidth="6" /><T x={0} y={20} s={56} c="#0a1431">€</T></g>,
	<g key="3"><path d="M-34 32 L-26 4 L24 -44 L42 -26 L-6 24Z" fill={C.carmesi} stroke="#0a1431" strokeWidth="6" strokeLinejoin="round" /><path d="M-40 46 H42" stroke="#0a1431" strokeWidth="7" strokeLinecap="round" /></g>,
	<g key="4"><rect x="-38" y="-44" width="76" height="92" rx="10" fill={C.azul} /><path d="M-18 4 L-4 20 L22 -14" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></g>,
];
const E2: FC<P> = ({v}) => {
	const t = useT();
	const a = cuando(v, 'Así');
	const c = cuando(v, 'cuatro');
	return <>
		<Titulo a={0}>ASÍ <Oro>FICHA</Oro><br />EL BARÇA</Titulo>
		<Lienzo>
			{t < a && <g transform={`translate(450 0) scale(${muelle(t, 0, 12)})`}>
				<Jugador x={0} y={410} k={0.95} brazos={0.1 * Math.sin(t * 8)} />
				<rect x={-240} y={400} width={480} height={84} rx={42} fill={C.carmesi} stroke="#0a1431" strokeWidth={7} /><T x={0} y={458} s={44}>DANI OLMO · 2024</T>
			</g>}
			{iconos.map((ic, i) => {
				const p = muelle(t, a + i * 0.16, 11);
				const s = t > c ? 1 + 0.08 * Math.max(0, Math.sin((t - c) * 12 - i * 0.9)) : 1;
				return <g key={i} transform={`translate(${128 + i * 215} 250) scale(${p * s})`}>
					<rect x={-94} y={-150} width={188} height={300} rx={30} {...tarjeta} />
					<circle cy={-92} r={36} fill={C.carmesi} /><T x={0} y={-76} s={46}>{i + 1}</T>
					<g transform="translate(0 30) scale(1.25)">{ic}</g>
				</g>;
			})}
		</Lienzo>
		<Roberto s="r02-c06" />
	</>;
};

const once = [[90, 250], [230, 90], [215, 195], [215, 305], [230, 410], [420, 150], [400, 250], [420, 350], [660, 95], [660, 405]];
const E3: FC<P> = ({v}) => {
	const t = useT();
	const h = cuando(v, 'definen');
	const n = cuando(v, 'falta');
	return <>
		<Pasos activo={1} />
		<Titulo tam={118}><Oro>1.</Oro> ELEGIR</Titulo>
		<Lienzo>
			<g transform={`translate(0 ${(1 - muelle(t, 0, 14)) * 60})`}>
				<rect x={20} y={10} width={860} height={480} rx={26} fill={C.cesped} stroke={C.hueso} strokeWidth={12} />
				<g stroke="#fff" strokeWidth={5} fill="none" opacity=".6"><path d="M450 16 V484 M26 130 H150 V370 H26 M874 130 H750 V370 H874" /><circle cx={450} cy={250} r={78} /></g>
				{once.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${muelle(t, 0.1 + i * 0.07, 10)})`}><circle r={33} fill={i ? C.azul : C.oro} stroke="#fff" strokeWidth={6} /><path d="M-11 -30 V30 M11 -30 V30" stroke={i ? C.rojo : 'none'} strokeWidth={9} /></g>)}
				<path d="M450 250 C540 190 600 210 665 240" stroke={C.oro} strokeWidth={10} strokeDasharray="22 16" strokeDashoffset={-t * 60} fill="none" opacity={tramo(t, h - 0.4, h)} />
				<g transform={`translate(735 250) scale(${muelle(t, h - 0.3, 9) * (1 + 0.1 * Math.sin(t * 11))})`}>
					<circle r={56} fill={t > n ? C.oro : 'rgba(255,255,255,.18)'} stroke={C.oro} strokeWidth={9} strokeDasharray="20 12" /><T x={0} y={25} s={72} c={t > n ? '#0a1431' : '#fff'}>?</T>
				</g>
			</g>
		</Lienzo>
		<Roberto s="r08-c03" />
	</>;
};

const Sede = ({x, c, n}: {x: number; c: string; n: string}) => (
	<g transform={`translate(${x} 0)`}>
		<path d="M-120 330 V190 Q0 110 120 190 V330Z" fill={c} stroke="#0a1431" strokeWidth={7} />
		{[-80, -32, 16, 64].map((q) => <rect key={q} x={q - 6} y={210} width={28} height={92} rx={14} fill={C.hueso} opacity=".9" />)}
		<path d="M0 142 V76" stroke={C.hueso} strokeWidth={7} /><path d="M3 78 L62 94 L3 114Z" fill={C.oro} />
		<T x={0} y={380} s={33}>{n}</T>
	</g>
);
const E4: FC<P> = ({v}) => {
	const t = useT();
	const a = cuando(v, 'Olmo');
	const m = cuando(v, 'variables');
	const n = Math.round(tramo(t, a, cuando(v, 'millones') + 0.1) * 55);
	return <>
		<Pasos activo={2} />
		<Titulo tam={112}><Oro>2.</Oro> NEGOCIAR</Titulo>
		<Lienzo>
			<Sede x={150} c={C.carmesi} n="BARÇA" /><Sede x={750} c="#55637F" n="LEIPZIG" />
			{Array.from({length: 7}, (_, i) => {
				const q = ((t * 0.75 + i / 7) % 1);
				return <g key={i} opacity={tramo(t, 0.4, 0.7) * Math.min(1, q * 8, (1 - q) * 8)} transform={`translate(${280 + q * 340} ${250 - Math.sin(q * Math.PI) * 150}) scale(${0.62})`}><circle r="44" fill={C.oro} stroke="#0a1431" strokeWidth="7" /><T x={0} y={20} s={56} c="#0a1431">€</T></g>;
			})}
			<g transform={`translate(450 412) scale(${muelle(t, a - 0.1, 11)})`}>
				<rect x={-205} y={-70} width={410} height={136} rx={30} fill={C.oro} stroke="#0a1431" strokeWidth={8} />
				<T x={0} y={34} s={96} c="#0a1431">~{n} M€</T>
			</g>
			<g opacity={tramo(t, m - 0.1, m + 0.15)}><rect x={650} y={398} width={246} height={62} rx={31} fill={C.carmesi} stroke="#0a1431" strokeWidth={6} /><T x={773} y={441} s={35}>+ variables</T></g>
		</Lienzo>
		<Fuente>Cifra de prensa · Fuente: ESPN</Fuente>
		<Roberto s="r04-c03" />
	</>;
};

const E5: FC<P> = ({v}) => {
	const t = useT();
	const f = cuando(v, 'firma');
	const a = cuando(v, '2030');
	const k = cuando(v, '500');
	const l = muelle(t, k - 0.05, 9);
	return <>
		<Pasos activo={3} />
		<Titulo tam={118}><Oro>3.</Oro> FIRMAR</Titulo>
		<Lienzo>
			<g transform={`translate(195 250) scale(${muelle(t, 0.25, 11)})`}>
				<rect x={-170} y={-190} width={340} height={380} rx={30} fill="#fff" stroke="#0a1431" strokeWidth={7} />
				<path d="M0 60 C-130 -30 -90 -140 0 -80 C90 -140 130 -30 0 60Z" fill={C.rojo} transform={`translate(0 -20) scale(${1 + 0.07 * Math.max(0, Math.sin(t * 10))})`} />
				<path d="M-140 -25 H-60 L-35 -75 L-5 35 L22 -25 H140" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tramo(t, 0.4, 1.3)} stroke="#0a1431" strokeWidth={9} fill="none" strokeLinejoin="round" />
				<T x={0} y={110} s={34} c="#0a1431">REVISIÓN</T><T x={0} y={150} s={34} c="#0a1431">MÉDICA</T>
			</g>
			<g transform={`translate(640 250) rotate(${(1 - muelle(t, f - 0.5, 12)) * 14}) scale(${muelle(t, f - 0.5, 12)})`}>
				<rect x={-235} y={-235} width={470} height={470} rx={18} {...tarjeta} />
				<T x={0} y={-172} s={44} c={C.carmesi}>CONTRATO</T>
				{[-140, -110].map((y) => <rect key={y} x={-180} y={y} width={y === -110 ? 250 : 360} height={12} rx={6} fill="#b9b3a2" />)}
				<g opacity={tramo(t, a - 0.1, a + 0.15)}><T x={0} y={-34} s={50} c={C.azul}>Hasta 2030</T></g>
				<path d="M-150 190 C-110 100 -90 220 -60 165 S-20 130 0 180 S50 200 70 150 S120 190 155 165" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tramo(t, f - 0.05, f + 0.75)} stroke={C.azul} strokeWidth={9} fill="none" strokeLinecap="round" />
				<path d="M-180 212 H180" stroke="#8d8877" strokeWidth={5} />
				<g transform={`translate(20 58) rotate(-7) scale(${l ? 2 - l : 0})`}>
					<rect x={-185} y={-62} width={370} height={124} rx={16} fill={C.hueso} stroke={C.rojo} strokeWidth={9} /><T x={0} y={-16} s={29} c={C.rojo}>CLÁUSULA</T><T x={0} y={42} s={58} c={C.rojo}>500 M€</T>
				</g>
			</g>
		</Lienzo>
		<Fuente>Contrato y cláusula de Olmo · Fuente: FC Barcelona</Fuente>
		<Roberto s="r01-c01" />
	</>;
};

const E6: FC<P> = ({v}) => {
	const t = useT();
	const s = cuando(v, 'LaLiga');
	const tope = cuando(v, 'tope');
	const c = cuando(v, 'cabes');
	const j = cuando(v, 'juegas');
	const cae = tramo(t, c - 0.35, c + 0.05);
	const reb = sacudida(t, c + 0.05, 12);
	const reja = muelle(t, j - 0.12, 16);
	return <>
		<Pasos activo={4} />
		<Lienzo>
			<g transform="translate(0 0)">
				<rect x={90} y={130} width={360} height={350} rx={18} fill="rgba(5,12,34,.55)" stroke={C.hueso} strokeWidth={8} />
				{Array.from({length: 12}, (_, i) => {
					const col = i % 3, fil = Math.floor(i / 3);
					const p = muelle(t, 0.5 + i * ((s - 0.4) / 12), 14);
					return <g key={i} opacity={Math.min(1, p * 2)} transform={`translate(${108 + col * 110} ${394 - fil * 76 - (1 - p) * 180})`}><rect width={104} height={70} rx={10} fill={[C.cielo, C.rojo, C.oro][(col + fil) % 3]} /><circle cx={52} cy={25} r={13} fill="#fff" /><path d="M28 62 Q52 30 76 62Z" fill="#fff" /></g>;
				})}
				<g opacity={tramo(t, tope - 0.15, tope + 0.1)}><path d="M60 145 H480" stroke={C.rojo} strokeWidth={13} strokeDasharray="26 12" /><rect x={-10} y={60} width={250} height={64} rx={14} fill={C.rojo} /><T x={115} y={105} s={36}>TOPE LALIGA</T></g>
				<g transform={`translate(${330 + reb} ${-18 + cae * 78}) rotate(${t > c ? 9 : 0})`} opacity={tramo(t, tope + 0.2, tope + 0.4)}>
					<rect width={118} height={76} rx={10} fill="#fff" stroke={C.rojo} strokeWidth={7} /><T x={59} y={54} s={46} c={C.rojo}>+1</T>
				</g>
			</g>
			<Jugador x={690} y={475} k={1} triste={t > c} />
			<g transform="translate(465 40) scale(.5 .9)"><g opacity={t > j - 0.12 ? 1 : 0}><Reja p={reja} dx={sacudida(t, j + 0.1)} /></g></g>
		</Lienzo>
		<Titulo tam={112}><Oro>4.</Oro> INSCRIBIR</Titulo>
		<Fuente>Límite de coste de plantilla · Fuente: LaLiga</Fuente>
		<Roberto s="r01-c05" />
	</>;
};

const E7: FC<P> = ({v}) => {
	const t = useT();
	const p = cuando(v, 'dos');
	const m = [p, p + 0.5, cuando(v, 'inscribieron')];
	return <>
		<Titulo a={0} tam={96}>OLMO, <Oro>FUERA</Oro><br />2 JORNADAS</Titulo>
		<Lienzo>
			{m.map((a, i) => {
				const ok = i === 2, k = muelle(t, a, 9);
				return <g key={i} transform={`translate(${150 + i * 300} ${250 + (ok ? -14 * Math.sin(k * Math.PI) : 0)}) scale(${muelle(t, i * 0.13, 11) * (ok ? 1 + 0.06 * k : 1)})`}>
					<rect x={-128} y={-180} width={256} height={370} rx={26} {...tarjeta} />
					<path d="M-124 -100 V-150 Q-124 -176 -100 -176 H100 Q124 -176 124 -150 V-100Z" fill={ok ? C.verde : C.carmesi} />
					<T x={0} y={-122} s={38}>JORNADA</T><T x={0} y={8} s={118} c="#0a1431">{i + 1}</T>
					<g transform={`translate(0 105) scale(${k})`}>{ok
						? <><circle r={62} fill={C.verde} /><path d="M-28 2 L-8 24 L30 -20" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>
						: <><circle r={62} fill={C.rojo} /><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="#fff" strokeWidth={17} strokeLinecap="round" /></>}</g>
				</g>;
			})}
			<g opacity={tramo(t, m[2] + 0.4, m[2] + 0.7)}><T x={750} y={486} s={34} c={C.oro}>27 ago 2024</T></g>
		</Lienzo>
		<Fuente>Fuentes: Flashscore, beIN Sports</Fuente>
		{t < m[2] ? <Roberto s="r02-c03" /> : <Roberto s="r06-c09" a={m[2]} />}
	</>;
};

const E8: FC<P> = ({v}) => {
	const t = useT();
	const g = cuando(v, 'gol');
	const q = tramo(t, g - 0.45, g);
	const tras = Math.max(0, t - g);
	const bx = 150 + q * 480 + Math.min(tras * 60, 25), by = 440 - Math.sin(q * Math.PI * 0.62) * 300 - q * 10 + Math.min(tras * 240, 150);
	return <>
		{t < g - 0.05 ? <Titulo tam={100}>JORNADA <Oro>3</Oro></Titulo> : <Titulo a={g - 0.05} tam={150}><Oro>¡GOOOL!</Oro></Titulo>}
		<Lienzo>
			<g transform={`translate(${sacudida(t, g, 10)} 0)`}>
				<g stroke="#dfe7f5" strokeWidth={3.5} opacity=".7">{Array.from({length: 13}, (_, i) => <path key={'a' + i} d={`M${385 + i * 38} 70 Q${385 + i * 38 + (t > g ? 24 * Math.sin(tras * 16) * Math.exp(-tras * 3) : 0)} 260 ${385 + i * 38} 450`} fill="none" />)}{Array.from({length: 10}, (_, i) => <path key={'b' + i} d={`M380 ${80 + i * 41} H850`} />)}</g>
				<path d="M372 462 V62 H858 V462" stroke="#fff" strokeWidth={20} fill="none" strokeLinejoin="round" />
				<path d="M0 468 H900" stroke={C.cesped} strokeWidth={26} />
			</g>
			<Jugador x={135} y={468} k={0.92} brazos={tramo(t, g, g + 0.2)} />
			<Balon x={bx} y={by} g={t * 700} r={40} />
			<g transform={`translate(615 -2) scale(${muelle(t, g + 0.15, 10)})`}><rect x={-235} y={-46} width={470} height={92} rx={20} fill="#071230" stroke={C.oro} strokeWidth={7} /><T x={0} y={18} s={52}>RAYO 1 – 2 BARÇA</T></g>
		</Lienzo>
		{t > g && <svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: 90}, (_, i) => {
			const a = random('a' + i) * 6.28, s = 350 + random('s' + i) * 900;
			return <rect key={i} width={16} height={26} rx={3} fill={[C.oro, C.rojo, C.cielo, C.hueso][i % 4]} transform={`translate(${540 + Math.cos(a) * s * (1 - Math.exp(-tras * 2)) * 0.9} ${760 + Math.sin(a) * s * (1 - Math.exp(-tras * 2)) + tras * tras * 300}) rotate(${tras * 400 + i * 40})`} />;
		})}</svg>}
		<Fuente>Fuente: CBS Sports</Fuente>
		{t < g ? <Roberto s="r02-c03" /> : <Roberto s="r01-c04" a={g} />}
	</>;
};

const E9: FC<P> = ({v}) => {
	const t = useT();
	const p = cuando(v, 'Porque');
	const j = cuando(v, 'firma');
	return <>
		<Lienzo>
			<Jugador x={450} y={470} k={1.05} />
			<Reja p={muelle(t, j - 0.25, 18)} dx={sacudida(t, j)} />
		</Lienzo>
		{t < p ? <Titulo tam={112}>FIRMAR<br /><Oro>≠</Oro> JUGAR</Titulo> : <Gancho />}
		<Roberto s="r02-c03" a={t < p ? 0.05 : -1} />
	</>;
};

const ESC = [E1, E2, E3, E4, E5, E6, E7, E8, E9];
const SFX: [number, string, string, number, number][] = [
	// escena, palabra, efecto, volumen, desfase
	[0, 'puedes', 'reja', 0.45, 0], [2, 'falta', 'ding', 0.25, 0], [3, 'variables', 'pop', 0.4, 0], [3, 'millones', 'ding', 0.25, 0],
	[4, '500', 'reja', 0.3, 0], [5, 'cabes', 'error', 0.3, 0], [5, 'juegas', 'reja', 0.5, 0], [6, 'dos', 'error', 0.22, 0], [6, 'dos', 'error', 0.22, 0.5],
	[6, 'inscribieron', 'ding', 0.35, 0], [7, 'Entró', 'silbato', 0.16, 0], [7, 'gol', 'publico', 0.55, -0.05], [8, 'firma', 'reja', 0.45, -0.1],
];
const En = ({s, children}: {s: number; children: ReactNode}) => <Sequence from={Math.round(s * FPS)} layout="none">{children}</Sequence>;

export const Short01 = () => {
	fijarTotal(TOTAL);
	return (
	<AbsoluteFill style={{background: C.noche}}>
		<Fondo />
		{ESC.map((E, i) => (
			<Sequence key={i} from={inicios[i]} durationInFrames={largos[i]} premountFor={i ? 20 : 0}>
				<E v={V[i]} />
				<Subs v={V[i]} />
				<Audio src={staticFile(`voz/01/${i + 1}.wav`)} />
			</Sequence>
		))}
		{inicios.slice(1).map((f) => <Sequence key={f} from={f - 6} layout="none"><Audio src={staticFile('audio/whoosh.wav')} volume={0.22} /></Sequence>)}
		{SFX.map(([e, w, a, vol, d], i) => <En key={i} s={inicios[e] / FPS + cuando(V[e], w) + d}><Audio src={staticFile(`audio/${a}.wav`)} volume={vol} /></En>)}
		<Audio src={staticFile('audio/musica.wav')} loop volume={0.13} />
	</AbsoluteFill>
	);
};
