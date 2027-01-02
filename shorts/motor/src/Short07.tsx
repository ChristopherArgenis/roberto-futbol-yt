import {Audio} from '@remotion/media';
import type {FC} from 'react';
import {AbsoluteFill, Sequence, random, staticFile} from 'remotion';
import {Balon, C, Confeti, FPS, Fondo, Fuente, Lienzo, Oro, Roberto, Subs, T, Titulo, Voz, cuando, fijarTotal, muelle, tramo, useT} from './kit';
import {Cuadro, N, Placa} from './futbol';
import {Persona, Pose, celebra, lamenta, quieto} from './persona';
import {Tiro} from './Short04';
import voz from './voz-07.json';

const V = voz as Voz[];
const PAUSA = [0.35, 0.4, 0.4, 0.4, 0.6, 0.55, 0.45, 0.6, 0];
const largos = V.map((v, i) => Math.round((v.dur + PAUSA[i]) * FPS));
const inicios = largos.map((_, i) => largos.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = largos.reduce((a, b) => a + b, 0);
type P = {v: Voz};
const ROJO = '#FF4A62';

/** Grada de aficionados; de pie y saltando si "fiesta". */
const Grada = ({filas = 3, y = 60, fiesta, gris}: {filas?: number; y?: number; fiesta?: boolean; gris?: boolean}) => {
	const t = useT();
	return <g style={{filter: gris ? 'grayscale(1) brightness(.75)' : undefined}}>
		{Array.from({length: filas}, (_, f) => <g key={f}>
			<rect x={-10} y={y + f * 62 + 44} width={920} height={70} fill={f % 2 ? '#1B3F86' : '#16356F'} />
			{Array.from({length: 15}, (_, i) => {
				const s = random(`g${f}-${i}`), x = 18 + i * 62 + (f % 2) * 28, b = fiesta ? Math.abs(Math.sin(t * 8 + s * 6)) * 16 : 0, piel = ['#F0C09C', '#C98F66', '#8A5A3C', '#E3AC84'][Math.floor(s * 4)], cam = i % 3 === 0 ? C.oro : i % 2 ? '#A3123A' : '#2A57AE';
				return <g key={i} transform={`translate(${x} ${y + f * 62 - b})`}>
					{fiesta && [-1, 1].map((d) => <path key={d} d={`M${d * 15} 40 L${d * 24} ${2 + 5 * Math.sin(t * 14 + s * 9)}`} stroke={piel} strokeWidth={9} strokeLinecap="round" />)}
					<rect x={-20} y={30} width={40} height={42} rx={12} fill={cam} stroke={N} strokeWidth={4} /><circle cy={16} r={16} fill={piel} stroke={N} strokeWidth={4} />
					<path d="M-16 13 Q-14 -4 0 -3 Q14 -4 16 13 Q0 4 -16 13Z" fill={s > 0.5 ? '#2a1a10' : '#5b3b23'} />
					{fiesta ? <path d="M-6 21 Q0 29 6 21Z" fill="#5a1414" /> : <circle cy={23} r={3.5} fill="#3a1414" />}
				</g>;
			})}
		</g>)}
	</g>;
};
const Silbidos = ({a = 0}: {a?: number}) => { const t = useT(); return <>{[[120, 120], [330, 60], [560, 130], [770, 70], [660, 230], [200, 235]].map(([x, y], i) => { const q = ((t - a) * 1.3 + i * 0.37) % 1; return <g key={i} transform={`translate(${x + q * 30} ${y - q * 46}) rotate(${i % 2 ? 9 : -9}) scale(${0.7 + q * 0.5})`} opacity={t < a ? 0 : Math.sin(q * Math.PI)}><T x={0} y={0} s={46} c="#fff">¡FIUUU!</T></g>; })}</>; };

const Gancho = () => <Titulo fijo tam={106}><span style={{color: ROJO}}>SILBADO…</span><br />¿Y <Oro>CAPITÁN</Oro>?</Titulo>;
const Portada = () => {
	const t = useT();
	return <Lienzo>
		<clipPath id="iz"><path d="M0 0 H475 L425 500 H0Z" /></clipPath><clipPath id="de"><path d="M475 0 H900 V500 H425Z" /></clipPath>
		<rect x={0} y={0} width={900} height={500} rx={26} fill={N} />
		<g clipPath="url(#iz)"><g style={{filter: 'grayscale(1)'}}><rect width={480} height={500} fill="#5b6372" /><Persona q="raphinha" x={215} y={470} k={0.98} pose={lamenta()} /></g></g>
		<g clipPath="url(#de)"><rect x={420} width={480} height={500} fill={C.carmesi} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-45 -560 H45Z" transform={`translate(675 280) rotate(${i * 30 + t * 12})`} fill={C.oro} opacity=".28" />)}<Persona q="raphinha" x={675} y={470} k={0.98} cap pose={celebra(t)} /></g>
		<path d="M475 0 L425 500" stroke="#fff" strokeWidth={10} /><rect x={0} y={0} width={900} height={500} rx={26} fill="none" stroke="#fff" strokeWidth={8} />
		<Placa x={205} y={476} w={250} s={48} fondo="#3c4350">2023</Placa><Placa x={690} y={476} w={250} s={48} fondo={C.oro} c={N}>2026</Placa>
	</Lienzo>;
};
const E1: FC<P> = () => <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} fijo={useT() < 0.03} /></>;

const E2: FC<P> = ({v}) => {
	const t = useT(), si = cuando(v, 'grada') - 0.1, g = cuando(v, 'marca') + 0.1, o = cuando(v, 'tapa') - 0.1, oidos: Pose = {...lamenta(), cara: 'serio'};
	return <>
		{t < si ? <Titulo tam={118}><Oro>20 DIC 2023</Oro></Titulo> : t < g ? <Titulo a={si} tam={150}><span style={{color: ROJO}}>¡SILBIDOS!</span></Titulo> : t < o ? <Titulo a={g} tam={165}><Oro>¡GOL!</Oro></Titulo> : <Titulo a={o} tam={104}>SE TAPA<br /><Oro>LOS OÍDOS</Oro></Titulo>}
		<Lienzo>
			{t >= g - 0.75 && t < o ? <Tiro q="raphinha" g={g} dest={[680, 210]} meta="metaB" vuelo={-1} desde={g - 0.75} /> : <>
				<Cuadro><rect width={900} height={500} fill="#0f2450" /><Grada filas={4} y={20} /><path d="M-10 330 H910 V510 H-10Z" fill={C.cesped} /><path d="M-10 330 H910" stroke="#fff" strokeWidth={5} />
					<Persona q="raphinha" x={450} y={484} k={0.96} pose={t >= o ? oidos : {...quieto(t), cara: t > si ? 'triste' : 'serio'}} />
				</Cuadro>
				<g opacity={t >= o ? 0.45 : 1}><Silbidos a={si} /></g>
			</>}
		</Lienzo>
		<Fuente>Barça - Almería · Recreación aproximada · Fuente: Tribuna</Fuente>
		{t < o ? <Roberto s="r02-c03" /> : <Roberto s="r01-c05" a={o} />}
	</>;
};
const Camiseta = ({nombre, k = 1}: {nombre: string; k?: number}) => <g transform={`scale(${k} 1)`}>
	<clipPath id="ce"><path d="M-78 -205 Q0 -178 78 -205 L245 -120 L195 15 L140 -12 V225 H-140 V-12 L-195 15 L-245 -120Z" /></clipPath>
	<g clipPath="url(#ce)"><rect x={-260} y={-220} width={520} height={460} fill="#163C86" />{[-118, -23, 72].map((x) => <rect key={x} x={x} y={-220} width={46} height={460} fill="#A3123A" />)}<path d="M90 -210 L250 -120 V240 H110 Q150 20 90 -210Z" fill="#000" opacity=".12" /></g>
	<path d="M-78 -205 Q0 -178 78 -205 L245 -120 L195 15 L140 -12 V225 H-140 V-12 L-195 15 L-245 -120Z" fill="none" stroke={N} strokeWidth={10} strokeLinejoin="round" />
	<T x={0} y={-112} s={nombre.length > 9 ? 33 : 46} c={C.oro}>{nombre}</T><T x={0} y={135} s={235} c={C.oro}>11</T>
</g>;
const E3: FC<P> = ({v}) => {
	const t = useT(), q = cuando(v, 'querían') - 0.1, n = cuando(v, 'Nico'), u = tramo(t, n - 0.2, n + 0.2), giro = Math.abs(Math.cos(u * Math.PI));
	return <>
		{t < q ? <Titulo tam={118}>VERANO <Oro>2024</Oro></Titulo> : t < n ? <Titulo a={q} tam={104}>LO QUERÍAN<br /><span style={{color: ROJO}}>FUERA</span></Titulo> : <Titulo a={n} tam={104}>¿<Oro>NICO WILLIAMS</Oro>?</Titulo>}
		<Lienzo>
			<g transform={`translate(560 250) rotate(${Math.sin(t * 2) * 2})`}><Camiseta nombre={u < 0.5 ? 'RAPHINHA' : 'NICO WILLIAMS'} k={Math.max(0.04, giro)} /></g>
			<Persona q="raphinha" x={140} y={478} k={0.94} pose={{...quieto(t), cara: t > q ? 'triste' : 'serio'}} />
			{t > n + 0.1 && <g transform={`translate(790 92) rotate(10) scale(${muelle(t, n + 0.15, 8)})`}><T x={0} y={40} s={170} c={ROJO}>?</T></g>}
		</Lienzo>
		<Fuente>Fuentes: Bitbol, ESPN</Fuente>
		<Roberto s="r04-c03" />
	</>;
};
const E4: FC<P> = ({v}) => {
	const t = useT(), l = cuando(v, 'llamó') - 0.1, c = cuando(v, 'contaba') - 0.05, vib = t > l && t < c ? Math.sin(t * 60) * 5 : 0;
	return <>
		{t < l ? <Titulo tam={118}>YA SE <span style={{color: ROJO}}>IBA</span>…</Titulo> : <Titulo a={l} tam={112}>LO LLAMA <Oro>FLICK</Oro></Titulo>}
		<Lienzo>
			<Persona q="raphinha" x={t < l ? 200 + 60 * tramo(t, 0, l) : 260 - 60 * tramo(t, l, l + 0.3)} y={478} k={0.96} pose={t < l ? {...quieto(t), cara: 'triste'} : t < c ? {...quieto(t), cara: 'serio'} : celebra(t)} />
			<g transform={`translate(${410 + (t < l ? 60 * tramo(t, 0, l) : 60)} 478) rotate(${t > c ? 90 * tramo(t, c, c + 0.35) : 0} 82 0)`}><path d="M-34 -150 V-190 H34 V-150" fill="none" stroke={N} strokeWidth={14} /><rect x={-82} y={-150} width={164} height={146} rx={18} fill={C.oro} stroke={N} strokeWidth={8} /><path d="M-44 -150 V-4 M44 -150 V-4" stroke="#8a5f17" strokeWidth={12} /></g>
			{t > l - 0.05 && <g transform={`translate(${715 + vib} 240) rotate(${8 + vib * 0.4}) scale(${muelle(t, l, 10)})`}>
				<rect x={-118} y={-215} width={236} height={430} rx={38} fill={N} stroke="#fff" strokeWidth={8} /><rect x={-98} y={-180} width={196} height={356} rx={16} fill={t < c ? '#20406f' : '#1E7B45'} />
				<circle cy={-85} r={50} fill={C.hueso} /><circle cy={-98} r={19} fill="#7b8496" /><path d="M-34 -52 Q0 -92 34 -52 Q0 -22 -34 -52Z" fill="#7b8496" />
				<T x={0} y={18} s={42}>FLICK</T>{t < c ? <><circle cx={-46} cy={110} r={30} fill={C.rojo} /><circle cx={46} cy={110} r={30} fill="#35B55E" /></> : <><T x={0} y={85} s={33}>CUENTA</T><T x={0} y={124} s={33}>CON ÉL</T></>}
			</g>}
			{t > l && t < c && [0, 1, 2].map((i) => <path key={i} d={`M${560 - i * 26} ${160 - i * 12} Q${535 - i * 28} 235 ${560 - i * 26} ${310 + i * 12}`} fill="none" stroke={C.oro} strokeWidth={10} strokeLinecap="round" opacity={(Math.sin(t * 14 - i) + 1) / 2} />)}
		</Lienzo>
		<Fuente>Fuentes: beIN Sports, La Prensa</Fuente>
		<Roberto s={t < l ? 'r01-c05' : 'r02-c03'} a={t < l ? 0 : l} />
	</>;
};
const E5: FC<P> = ({v}) => {
	const t = useT(), g = cuando(v, 'triplete') + 0.25, m = cuando(v, 'Montjuïc') - 0.1;
	return <>
		{t < g - 0.15 ? <Titulo tam={118}><Oro>23 OCT 2024</Oro></Titulo> : t < m ? <Titulo a={g - 0.15} tam={150}><Oro>¡TRIPLETE!</Oro></Titulo> : <Titulo a={m} tam={118}>¡TODOS <Oro>DE PIE</Oro>!</Titulo>}
		<Lienzo>{t < m ? <>
			<Tiro q="raphinha" g={g} dest={[690, 190]} vuelo={-1} />
			{[0, 1, 2].map((i) => <g key={i} transform={`translate(${470 + i * 140} 405) scale(${muelle(t, g + 0.1 + i * 0.13, 8)})`}><circle r={58} fill={C.oro} stroke={N} strokeWidth={8} /><Balon x={0} y={0} r={42} g={t * 90} /></g>)}
		</> : <>
			<Cuadro><rect width={900} height={500} fill="#0f2450" /><Grada filas={4} y={34} fiesta /><path d="M-10 345 H910 V510 H-10Z" fill={C.cesped} /><path d="M-10 345 H910" stroke="#fff" strokeWidth={5} /><Persona q="raphinha" x={450} y={486} k={0.9} pose={celebra(t)} /></Cuadro>
			<Placa x={690} y={452} w={390} s={38} fondo={C.oro} c={N}>BARÇA 4-1 BAYERN</Placa>
		</>}</Lienzo>
		<Confeti a={g} />
		<Fuente>Recreación aproximada · Fuentes: FC Barcelona, ESPN</Fuente>
		{t < g ? <Roberto s="r02-c03" /> : <Roberto s="r01-c04" a={g} />}
	</>;
};
const E6: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '6') - 0.1, b = cuando(v, '24') - 0.1;
	const monton = (n: number, x0: number, y0: number, col: number, e: number, d: number) => Array.from({length: n}, (_, i) => { const q = d + i * (0.6 / n); return t > q ? <g key={i} transform={`translate(${x0 + (i % col) * e} ${y0 - Math.floor(i / col) * e - (1 - muelle(t, q, 12)) * 120})`}><Balon x={0} y={0} r={e * 0.45} g={i * 47} /></g> : null; });
	return <>
		<Titulo tam={118}>GOLES EN <Oro>LIGA</Oro></Titulo>
		<Lienzo>
			<g style={{filter: 'grayscale(1)'}}><rect x={10} y={20} width={380} height={400} rx={22} fill="#4b5363" stroke={N} strokeWidth={7} />{monton(6, 82, 375, 3, 78, a)}</g>
			<rect x={420} y={20} width={470} height={400} rx={22} fill={C.carmesi} stroke={C.oro} strokeWidth={8} />{monton(24, 482, 378, 6, 69, b)}
			{t > a && <T x={200} y={185} s={150} c="#fff">6</T>}{t > b && <g transform={`translate(655 105) scale(${muelle(t, b + 0.5, 8)})`}><T x={0} y={18} s={118} c={C.oro}>24</T></g>}
			<Placa x={200} y={450} w={350} s={32} fondo="#3c4350">LIGA 2023-24</Placa><Placa x={655} y={450} w={430} s={32} fondo={C.oro} c={N}>2026-27, A DICIEMBRE</Placa>
		</Lienzo>
		<Confeti a={b + 0.5} />
		<Fuente>Al cierre de 2026 · Fuentes: Soccerway, AFP</Fuente>
		<Roberto s={t < b ? 'r02-c03' : 'r01-c01'} a={t < b ? 0 : b} />
	</>;
};
const E7: FC<P> = ({v}) => {
	const t = useT(), c = cuando(v, 'capitán') - 0.05, b = cuando(v, 'brasileño') - 0.15, u = tramo(t, 0.3, c);
	return <>
		{t < c ? <Titulo tam={118}><Oro>AGOSTO 2026</Oro></Titulo> : t < b ? <Titulo a={c} tam={165}><Oro>¡CAPITÁN!</Oro></Titulo> : <Titulo a={b} tam={104}>1.<sup style={{fontSize: '0.5em'}}>er</sup> CAPITÁN<br /><Oro>BRASILEÑO</Oro></Titulo>}
		<Lienzo>
			{t > c && Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-34 -300 H34Z" transform={`translate(330 240) rotate(${i * 30 + t * 14})`} fill={C.oro} opacity=".2" />)}
			<Persona q="raphinha" x={330} y={482} k={1.02} cap={t > c} pose={t > b ? celebra(t) : quieto(t)} />
			{t <= c && <g transform={`translate(${720 - 310 * u} ${240 - 30 * u - Math.sin(u * Math.PI) * 50}) rotate(${u * 340}) scale(${1.7 - 1.25 * u})`}><rect x={-75} y={-50} width={150} height={100} rx={14} fill="#F6C944" stroke={N} strokeWidth={8} />{[-32, -2, 28].map((y) => <rect key={y} x={-71} y={y} width={142} height={12} fill="#D5202F" />)}<T x={0} y={27} s={74} c={N}>C</T></g>}
			{t > c && <g transform={`translate(700 200) scale(${muelle(t, c, 9)})`}><Placa x={0} y={0} w={340} s={46}>RAPHINHA</Placa></g>}
			{t > b && <g transform={`translate(700 300) scale(${muelle(t, b, 9)})`}><Placa x={0} y={0} w={340} s={38} fondo="#F7D417" c="#0B6B35">DE BRASIL</Placa></g>}
		</Lienzo>
		<Confeti a={c} />
		<Fuente>Fuentes: Excélsior, Ballondor.com</Fuente>
		<Roberto s="r02-c06" />
	</>;
};
const E8: FC<P> = () => {
	const t = useT();
	return <>
		<Titulo tam={150}><Oro>¡OVACIÓN!</Oro></Titulo>
		<Lienzo>
			<Cuadro><rect width={900} height={500} fill="#0f2450" /><Grada filas={4} y={34} fiesta /><path d="M-10 345 H910 V510 H-10Z" fill={C.cesped} /><path d="M-10 345 H910" stroke="#fff" strokeWidth={5} /><Persona q="raphinha" x={450} y={486} k={0.94} cap pose={celebra(t)} /></Cuadro>
			<Placa x={740} y={452} w={280} s={40}>CAMP NOU</Placa>
		</Lienzo>
		<Confeti a={0.1} />
		<Fuente>Recreación aproximada · Fuentes: Crónica Global, Vozpópuli</Fuente>
		<Roberto s="r01-c01" />
	</>;
};
const E9: FC<P> = ({v}) => {
	const t = useT(), c = cuando(v, 'Dímelo') - 0.05, e = cuando(v, 'que') - 0.02;
	if (t >= e) return <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} /></>;
	return <>
		<Titulo tam={112}>¿<Oro>DUDASTE</Oro><br />DE ÉL?</Titulo>
		<Lienzo>
			<Persona q="raphinha" x={220} y={482} k={1.02} cap pose={{...quieto(t), cara: t < c ? 'serio' : 'feliz'}} />
			{([['SÍ', C.carmesi, 145], ['NO', '#1C50B5', 275]] as const).map(([n, f, y], i) => <g key={n} transform={`translate(630 ${y}) scale(${muelle(t, 0.15 + i * 0.18, 9)})`}><Placa x={0} y={0} w={330} s={66} fondo={f}>{n}</Placa></g>)}
			<g transform={`translate(630 405) scale(${muelle(t, c, 9) * (1 + 0.04 * Math.sin(t * 9))})`}><path d="M-190 -44 H190 Q212 -44 212 -22 V22 Q212 44 190 44 H-110 L-150 74 L-146 44 H-190 Q-212 44 -212 22 V-22 Q-212 -44 -190 -44Z" fill={C.hueso} stroke={N} strokeWidth={7} /><T x={0} y={15} s={42} c={N}>¡COMENTA!</T></g>
		</Lienzo>
		<Roberto s="r08-c03" />
	</>;
};

const ESC = [E1, E2, E3, E4, E5, E6, E7, E8, E9];
const s = (e: number, w: string, d = 0) => inicios[e] / FPS + cuando(V[e], w) + d;
const SFX: [number, string, string, number, number][] = [
	[0, 'silbaron', 'silbato', 0.12, 0], [0, 'capitán', 'ding', 0.25, 0], [1, 'silba', 'silbato', 0.16, 0], [1, 'marca', 'publico', 0.35, 0.1], [2, 'querían', 'error', 0.22, 0], [2, 'Nico', 'pop', 0.4, 0],
	[3, 'llamó', 'ding', 0.35, 0], [3, 'contaba', 'pop', 0.35, 0], [4, 'triplete', 'publico', 0.55, 0.25], [4, 'Montjuïc', 'publico', 0.5, 0], [5, '6', 'pop', 0.35, 0], [5, '24', 'publico', 0.5, 0], [6, 'capitán', 'publico', 0.5, 0], [6, 'brasileño', 'ding', 0.25, 0], [7, 'Camp', 'publico', 0.6, 0], [8, 'Dímelo', 'pop', 0.4, 0],
];
export const Short07 = () => {
	fijarTotal(TOTAL);
	return (
		<AbsoluteFill style={{background: C.noche}}>
			<Fondo />
			{ESC.map((E, i) => (
				<Sequence key={i} from={inicios[i]} durationInFrames={largos[i]} premountFor={i ? 20 : 0}>
					<E v={V[i]} />
					<Subs v={V[i]} />
					<Audio src={staticFile(`voz/07/${i + 1}.wav`)} />
				</Sequence>
			))}
			{inicios.slice(1).map((f) => <Sequence key={f} from={f - 6} layout="none"><Audio src={staticFile('audio/whoosh.wav')} volume={0.22} /></Sequence>)}
			{SFX.map(([e, w, a, vol, d], i) => <Sequence key={i} from={Math.round(s(e, w, d) * FPS)} layout="none"><Audio src={staticFile(`audio/${a}.wav`)} volume={vol} /></Sequence>)}
			<Audio src={staticFile('audio/musica.wav')} loop volume={0.12} />
		</AbsoluteFill>
	);
};
