import {Audio} from '@remotion/media';
import type {FC} from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {Balon, C, Confeti, FPS, Fondo, Fuente, Lienzo, Oro, Roberto, Subs, T, Titulo, Voz, cuando, fijarTotal, muelle, tramo, useT} from './kit';
import {Cuadro, N, Placa} from './futbol';
import {Cabeza, GENTE, Persona, Quien, celebra, corre, quieto} from './persona';
import {Tiro} from './Short04';
import voz from './voz-05.json';

const V = voz as Voz[];
const PAUSA = [0.3, 0.4, 0.4, 0.4, 0.35, 0.4, 0.35, 0.4, 0];
const largos = V.map((v, i) => Math.round((v.dur + PAUSA[i]) * FPS));
const inicios = largos.map((_, i) => largos.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = largos.reduce((a, b) => a + b, 0);
type P = {v: Voz};
const PERICO = '#1F6FD1';

/** Lamine de bebé: caricatura propia, sentado, con sus rizos. */
const Bebe = ({x, y, k}: {x: number; y: number; k: number}) => {
	const t = useT(), m = Math.sin(t * 7), b = {stroke: N, strokeWidth: 5, strokeLinejoin: 'round' as const}, piel = GENTE.lamine.piel;
	return <g transform={`translate(${x} ${y}) scale(${k}) rotate(${m * 1.5})`}>
		<ellipse cx={0} cy={4} rx={120} ry={14} fill="#000" opacity=".28" />
		{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}>
			<path d="M20 -36 Q70 -52 98 -22 Q104 2 78 2 H18Z" fill={piel} {...b} /><path d="M84 -34 Q112 -40 116 -14 Q116 4 96 4 Q80 4 82 -12Z" fill="#F5F5F0" {...b} />
			<g transform={`rotate(${d * m * 9 - 18} 44 -106)`}><path d="M40 -118 Q84 -112 98 -84 Q100 -70 86 -70 Q66 -84 42 -86Z" fill={piel} {...b} /><path d="M38 -122 Q62 -122 74 -106 L62 -80 L40 -86Z" fill="#163C86" {...b} /></g>
		</g>)}
		<clipPath id="bebe"><path d="M-44 -124 Q0 -136 44 -124 Q62 -60 50 -4 Q0 8 -50 -4 Q-62 -60 -44 -124Z" /></clipPath>
		<g clipPath="url(#bebe)"><rect x={-70} y={-140} width={140} height={150} fill="#163C86" />{[-54, -12, 30].map((w) => <rect key={w} x={w} y={-140} width={24} height={150} fill="#A3123A" />)}</g>
		<path d="M-44 -124 Q0 -136 44 -124 Q62 -60 50 -4 Q0 8 -50 -4 Q-62 -60 -44 -124Z" fill="none" {...b} />
		<g transform={`translate(0 -112) scale(1.75 1.62) translate(0 318)`}><Cabeza r={{...GENTE.lamine, puntas: undefined, cejas: 3}} cara="feliz" /></g>
		<g fill="#E8735A" opacity=".45"><ellipse cx={-50} cy={-196} rx={13} ry={8} /><ellipse cx={50} cy={-196} rx={13} ry={8} /></g>
	</g>;
};
const Gancho = () => <Titulo fijo tam={128}>¡TENÍA<br /><Oro>1 AÑO</Oro>!</Titulo>;
const Portada = () => {
	const t = useT();
	return <Lienzo>
		<Bebe x={370} y={462} k={1.18} />
		<Balon x={690} y={430 - Math.abs(Math.sin(t * 5)) * 46} r={58} g={t * 120} />
		<Placa x={370} y={508} w={360} s={42}>LAMINE YAMAL</Placa>
	</Lienzo>;
};
const E1: FC<P> = () => <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} fijo={useT() < 0.03} /></>;

const E2: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '2009') + 0.1, g = cuando(v, 'Peña') + 0.15, c = cuando(v, 'Camp');
	const anio = Math.round(2027 - 18 * tramo(t, 0.1, a));
	return <>
		{t < a + 0.35 ? <Titulo tam={120}>VIAJE AL <Oro>PASADO</Oro></Titulo> : <Titulo a={a + 0.35} tam={112}><Oro>21 FEB 2009</Oro></Titulo>}
		<Lienzo>
			{t < a + 0.35 ? <g transform={`translate(450 250) scale(${t > a ? 1 + 0.12 * (1 - muelle(t, a, 8)) : 1})`}>
				<rect x={-270} y={-190} width={540} height={390} rx={34} fill={C.hueso} stroke={N} strokeWidth={10} /><path d="M-265 -80 V-156 Q-265 -185 -236 -185 H236 Q265 -185 265 -156 V-80Z" fill={C.carmesi} />
				{[-150, 150].map((x) => <rect key={x} x={x - 14} y={-222} width={28} height={74} rx={14} fill={C.oro} stroke={N} strokeWidth={7} />)}
				<T x={0} y={-112} s={50}>FEBRERO</T><T x={0} y={118} s={200} c={N}>{anio}</T>
			</g> : <>
				<Tiro q="delapena" g={g} dest={[690, 190]} meta="metaB" vuelo={-1} desde={a + 0.35} />
				<g opacity={muelle(t, g + 0.2)}><Placa x={690} y={60} w={290} s={40} fondo={C.oro} c={N}>2 GOLES</Placa></g>
				{t > c && <g transform={`translate(560 410) scale(${muelle(t, c, 10)})`}><Placa x={0} y={0} w={620} s={44} fondo="#071230">BARÇA 1 – 2 ESPANYOL</Placa></g>}
			</>}
		</Lienzo>
		<Fuente>{t < a + 0.35 ? 'LaLiga 2008/09, jornada 24 · Fuente: ESPN' : 'Recreación aproximada · Fuente: ESPN'}</Fuente>
		{t < g ? <Roberto s="r02-c03" /> : <Roberto s="r01-c05" a={g} />}
	</>;
};
const E3: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '30') - 0.1, b = cuando(v, '23') - 0.05, e = cuando(v, '7') - 0.05;
	return <>
		{t < b ? <Titulo tam={130}><Oro>30</Oro> DERBIS</Titulo> : t < e ? <Titulo a={b} tam={110}><Oro>23</Oro> DEL BARÇA</Titulo> : <Titulo a={e} tam={130}><Oro>7</Oro> EMPATES</Titulo>}
		<Lienzo>
			{Array.from({length: 30}, (_, i) => {
				const x = 58 + (i % 10) * 87, y = 75 + Math.floor(i / 10) * 118, k = muelle(t, Math.max(0, a - 0.5) + i * 0.025, 12), bar = i < 23, on = bar ? muelle(t, b + i * 0.03, 9) : muelle(t, e + (i - 23) * 0.06, 9);
				return <g key={i} transform={`translate(${x} ${y}) scale(${k * (1 + 0.25 * Math.sin(Math.min(1, on) * Math.PI))})`}>
					<circle r={38} fill={on < 0.3 ? '#2b4f9a' : bar ? '#163C86' : '#AEB6C6'} stroke={N} strokeWidth={6} />
					{bar && on >= 0.3 && <><path d="M-17 -31 H-3 V31 H-17Z M9 -33 H23 V29 H9Z" fill="#A3123A" /><circle r={38} fill="none" stroke={C.oro} strokeWidth={6} /></>}
					{!bar && on >= 0.3 && <path d="M-16 -8 H16 M-16 9 H16" stroke={N} strokeWidth={8} strokeLinecap="round" />}
				</g>;
			})}
			{t > b && <g transform={`translate(235 440) scale(${muelle(t, b, 10)})`}><Placa x={0} y={0} w={400} s={42}>BARÇA: 23</Placa></g>}
			{t > e && <g transform={`translate(665 440) scale(${muelle(t, e, 10)})`}><Placa x={0} y={0} w={400} s={42} fondo="#AEB6C6" c={N}>EMPATES: 7</Placa></g>}
		</Lienzo>
		<Fuente>Derbis de Liga desde el 21 de febrero de 2009 · Fuente: Flashscore</Fuente>
		<Roberto s="r02-c06" />
	</>;
};
const E4: FC<P> = ({v}) => {
	const t = useT(), s = cuando(v, 'sábado') - 0.05;
	return <>
		<Titulo tam={t < s ? 120 : 112}>{t < s ? <Oro>DERBI</Oro> : <>SÁBADO <Oro>2 ENE</Oro></>}</Titulo>
		<Lienzo>
			{(['perico3', 'perico1', 'perico2'] as Quien[]).map((q, i) => <Persona key={q} q={q} x={70 + i * 122 - (1 - muelle(t, i * 0.07, 12)) * 500} y={400} k={0.8} pose={{...quieto(t + i), cara: 'serio'}} />)}
			{(['raphinha', 'cancelo', 'olmo'] as Quien[]).map((q, i) => <Persona key={q} q={q} x={586 + i * 122 + (1 - muelle(t, i * 0.07, 12)) * 500} y={400} k={0.8} pose={{...quieto(t + i), cara: 'serio'}} />)}
			<g transform={`translate(450 215) rotate(-6) scale(${muelle(t, 0.2, 8)})`}><circle r={64} fill={C.oro} stroke={N} strokeWidth={9} /><T x={0} y={22} s={62} c={N}>VS</T></g>
			{[['21:00 ESPAÑA', 225], ['14:00 CDMX', 675]].map(([h, x], i) => <g key={h} transform={`translate(${x} 448) scale(${muelle(t, s + 0.15 + i * 0.15, 10)})`}><Placa x={0} y={0} w={410} s={46} fondo={i ? C.carmesi : PERICO}>{h}</Placa></g>)}
		</Lienzo>
		<Fuente>LaLiga 2026/27, jornada 18 · RCDE Stadium · Fuente: La Grada</Fuente>
		<Roberto s="r08-c03" />
	</>;
};
const E5: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '12') - 0.1, n = Math.min(12, Math.max(0, Math.floor((t - a) / 0.07) + 1));
	return <>
		{t < a ? <Titulo tam={165}><Oro>¡LÍDER!</Oro></Titulo> : <Titulo a={a} tam={120}><Oro>12</Oro> SEGUIDAS</Titulo>}
		<Lienzo>
			{t < a ? <>{(['lamine', 'raphinha', 'jesus'] as Quien[]).map((q, i) => <Persona key={q} q={q} x={190 + i * 260} y={i === 1 ? 400 : 460} k={0.86} pose={celebra(t + i * 0.2)} />)}<rect x={335} y={400} width={230} height={88} rx={14} fill={C.oro} stroke={N} strokeWidth={8} /><T x={450} y={468} s={72} c={N}>1</T></> :
				Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${85 + (i % 6) * 146} ${120 + Math.floor(i / 6) * 180}) scale(${i < n ? muelle(t, a + i * 0.07, 8) : 0})`}><circle r={64} fill={C.oro} stroke={N} strokeWidth={7} /><Balon x={0} y={0} r={46} g={t * 60 + i * 30} /></g>)}
			{t > a + 0.9 && <g transform={`translate(450 445) scale(${muelle(t, a + 0.9, 10)})`}><Placa x={0} y={0} w={560} s={44}>12 VICTORIAS EN LIGA</Placa></g>}
		</Lienzo>
		<Confeti a={a + 0.8} />
		<Fuente>Fuente: Las Voces del Pueblo</Fuente>
		<Roberto s="r01-c01" />
	</>;
};
const E6: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, 'lleva') - 0.1, e = cuando(v, 'perder'), d = Math.max(0.1, (e - a) / 7), n = Math.min(7, Math.max(0, (t - a) / d));
	return <>
		{t < a ? <Titulo tam={165}><Oro>¡OJO!</Oro></Titulo> : <Titulo a={a} tam={104}><Oro>7 JORNADAS</Oro><br />SIN PERDER</Titulo>}
		<Lienzo>
			{Array.from({length: 7}, (_, i) => { const k = muelle(t, a + i * d, 12), h = 50 + i * 27; return <g key={i}><rect x={185 + i * 98} y={472 - h * k} width={88} height={h * k} rx={8} fill={i % 2 ? '#F7F8FB' : PERICO} stroke={N} strokeWidth={6} />{k > 0.6 && <T x={229 + i * 98} y={472 - h * k + 42} s={36} c={i % 2 ? N : '#fff'}>{i + 1}</T>}</g>; })}
			{t < a && <g transform={`translate(480 400) rotate(${Math.sin(t * 9) * 5}) scale(${muelle(t, 0.1, 8)})`}><T x={0} y={0} s={400} c={C.oro}>!</T></g>}
			<path d="M0 472 H900" stroke={C.hueso} strokeWidth={6} />
			{(() => { const u = Math.min(6, Math.max(0, n - 0.3)), i = Math.floor(u), f = n < 0.3 ? -1 : u - i; const q = f < 0 ? 0 : 1; return <Persona q="perico2" x={q ? 229 + u * 98 : 95 + tramo(t, a, a + d) * 134} y={q ? 468 - (50 + u * 27) - Math.sin(Math.max(0, f) * Math.PI) * 34 : 468} k={0.5} pose={n >= 7 ? celebra(t) : t < a ? quieto(t) : corre(t)} />; })()}
		</Lienzo>
		<Fuente>Fuente: Las Voces del Pueblo</Fuente>
		<Roberto s="r04-c03" />
	</>;
};
const E7: FC<P> = ({v}) => {
	const t = useT(), js: [Quien, number, number][] = [['dejong', cuando(v, 'Jong'), cuando(v, 'lesionados')], ['christensen', cuando(v, 'Christensen'), cuando(v, 'lesionados') + 0.15], ['gerard', cuando(v, 'Gerard'), cuando(v, 'sancionado')]];
	return <>
		<Titulo tam={120}><span style={{color: '#FF4A62'}}>BAJAS</span> DEL BARÇA</Titulo>
		<Lienzo>
			{js.map(([q, a, b], i) => { const x = 150 + i * 300; return <g key={q}>
				<g transform={`translate(0 ${t < a - 0.1 ? 0 : -24 * Math.sin(Math.min(1, (t - a + 0.1) * 4) * Math.PI)})`} style={{filter: t < a - 0.1 ? 'brightness(0)' : undefined}} opacity={t < a - 0.1 ? 0.55 : 1}><Persona q={q} x={x} y={430} k={0.84} pose={t > b ? {...quieto(t), cara: 'triste'} : quieto(t + i)} /></g>
				<g transform={`translate(${x} 462) scale(${muelle(t, a, 10)})`}><Placa x={0} y={0} w={286} s={i === 2 ? 31 : 34}>{GENTE[q].nombre}</Placa></g>
				<g transform={`translate(${x + 92} 105) scale(${muelle(t, b, 8)})`}>{i < 2 ? <><circle r={46} fill="#fff" stroke={N} strokeWidth={7} /><path d="M-11 -29 H11 V-11 H29 V11 H11 V29 H-11 V11 H-29 V-11 H-11Z" fill={C.rojo} /></> : <rect x={-32} y={-46} width={64} height={92} rx={9} fill="#E0213F" stroke={N} strokeWidth={7} transform="rotate(10)" />}</g>
			</g>; })}
		</Lienzo>
		<Fuente>Lesión y sanción · Fuentes: OneFootball, Tribuna</Fuente>
		<Roberto s="r01-c05" />
	</>;
};
const E8: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, 'Lamine') - 0.1, b = cuando(v, 'apunta') - 0.05;
	return <>
		{t < a ? <Titulo tam={104}>LA BUENA <Oro>NOTICIA</Oro></Titulo> : t < b ? <Titulo a={a} tam={120}>YA <Oro>ENTRENA</Oro></Titulo> : <Titulo a={b} tam={104}>¿VUELVE <Oro>LAMINE</Oro>?</Titulo>}
		<Lienzo>
			<Cuadro>
				<path d="M-10 330 H910 V510 H-10Z" fill={C.cesped} />
				{Array.from({length: 7}, (_, i) => { const x = ((((i * 190 - t * 620) % 1330) + 1330) % 1330) - 200; return <g key={i}><path d={`M${x} 330 l-60 180 h95 l40 -180Z`} fill="#fff" opacity=".08" /><path d={`M${x + 30} 428 l17 -46 l17 46Z`} fill="#FF8A2B" stroke={N} strokeWidth={5} /></g>; })}
				<path d="M-10 330 H910" stroke="#fff" strokeWidth={5} opacity=".6" />
				<Persona q="lamine" x={-150 + 510 * muelle(t, 0, 16)} y={470} k={0.84} pose={{...corre(t), cara: t > b ? 'feliz' : 'serio'}} />
				<Balon x={-20 + 530 * muelle(t, 0, 16) + Math.sin(t * 9) * 24} y={446} r={30} g={t * 700} />
			</Cuadro>
			{t > b && <g transform={`translate(720 130) rotate(8) scale(${muelle(t, b, 8)})`}><T x={0} y={90} s={260} c={C.oro}>?</T></g>}
			{t > a && <Placa x={330} y={478} w={340} s={38}>LAMINE YAMAL</Placa>}
		</Lienzo>
		<Fuente>Sin alta médica confirmada al 1 de enero · Fuente: Soy Fútbol</Fuente>
		{t < b ? <Roberto s="r02-c06" /> : <Roberto s="r01-c04" a={b} />}
	</>;
};
const E9: FC<P> = ({v}) => {
	const t = useT(), c = cuando(v, 'comentarios') - 0.1, e = cuando(v, 'vez') - 0.02;
	if (t >= e) return <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} /></>;
	return <>
		<Titulo tam={112}>¿TU <Oro>MARCADOR</Oro>?</Titulo>
		<Lienzo>
			<Persona q="perico1" x={92} y={480} k={0.74} pose={quieto(t)} /><Persona q="raphinha" x={808} y={480} k={0.74} pose={quieto(t + 1)} />
			<g transform={`translate(450 200) scale(${muelle(t, 0.05, 11)})`}><rect x={-265} y={-135} width={530} height={270} rx={30} fill="#071230" stroke={C.oro} strokeWidth={9} /><T x={-135} y={-76} s={37}>ESPANYOL</T><T x={135} y={-76} s={37}>BARÇA</T><T x={0} y={62} s={90} c={C.oro}>–</T>{[-135, 135].map((x, i) => <g key={x} transform={`translate(${x} 20) rotate(${Math.sin(t * 5 + i * 2) * 7})`}><T x={0} y={62} s={170} c={C.hueso}>?</T></g>)}</g>
			<g transform={`translate(450 420) scale(${muelle(t, c, 9)})`}><path d="M-210 -48 H210 Q232 -48 232 -26 V22 Q232 44 210 44 H-130 L-172 76 L-166 44 H-210 Q-232 44 -232 22 V-26 Q-232 -48 -210 -48Z" fill={C.hueso} stroke={N} strokeWidth={7} /><T x={0} y={14} s={42} c={N}>¡COMENTA!</T></g>
		</Lienzo>
		<Fuente>Espanyol - Barça · Sábado 2 de enero de 2027</Fuente>
		<Roberto s="r02-c06" />
	</>;
};

const ESC = [E1, E2, E3, E4, E5, E6, E7, E8, E9];
const s = (e: number, w: string, d = 0) => inicios[e] / FPS + cuando(V[e], w) + d;
const SFX: [number, string, string, number, number][] = [
	[0, 'año', 'ding', 0.25, 0], [1, '2009', 'pop', 0.4, 0.1], [1, 'Peña', 'publico', 0.4, 0.15], [1, 'Camp', 'error', 0.2, 0], [2, '23', 'ding', 0.25, 0], [2, '7', 'pop', 0.35, 0], [3, 'sábado', 'silbato', 0.12, 0],
	[4, '12', 'publico', 0.5, 0], [5, 'ojo', 'pop', 0.4, 0], [6, 'lesionados', 'error', 0.22, 0], [6, 'sancionado', 'silbato', 0.13, 0], [7, 'apunta', 'publico', 0.45, 0], [8, 'comentarios', 'pop', 0.4, 0],
];
export const Short05 = () => {
	fijarTotal(TOTAL);
	return (
		<AbsoluteFill style={{background: C.noche}}>
			<Fondo />
			{ESC.map((E, i) => (
				<Sequence key={i} from={inicios[i]} durationInFrames={largos[i]} premountFor={i ? 20 : 0}>
					<E v={V[i]} />
					<Subs v={V[i]} />
					<Audio src={staticFile(`voz/05/${i + 1}.wav`)} />
				</Sequence>
			))}
			{inicios.slice(1).map((f) => <Sequence key={f} from={f - 6} layout="none"><Audio src={staticFile('audio/whoosh.wav')} volume={0.22} /></Sequence>)}
			{SFX.map(([e, w, a, vol, d], i) => <Sequence key={i} from={Math.round(s(e, w, d) * FPS)} layout="none"><Audio src={staticFile(`audio/${a}.wav`)} volume={vol} /></Sequence>)}
			<Audio src={staticFile('audio/musica.wav')} loop volume={0.12} />
		</AbsoluteFill>
	);
};
