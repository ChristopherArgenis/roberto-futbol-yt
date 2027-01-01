import {Audio} from '@remotion/media';
import type {FC} from 'react';
import {AbsoluteFill, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {Balon, C, Confeti, FPS, Fondo, Fuente, Lienzo, Oro, Roberto, Subs, T, Titulo, Voz, cuando, fijarTotal, muelle, sacudida, tramo, useT} from './kit';
import {Cancha, Cuadro, Estela, N, Placa, Porteria, pista} from './futbol';
import {GENTE, Persona, Quien, celebra, corre, lamenta, quieto, tira, vuela} from './persona';
import voz from './voz-04.json';

const V = voz as Voz[];
const PAUSA = [0.15, 0.2, 0.7, 0.35, 0.7, 0.45, 0.7, 0.85, 0];
const largos = V.map((v, i) => Math.round((v.dur + PAUSA[i]) * FPS));
const inicios = largos.map((_, i) => largos.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = largos.reduce((a, b) => a + b, 0);
type P = {v: Voz};

/** Lluvia en todo el cuadro. */
const Lluvia = () => {
	const t = useCurrentFrame() / FPS;
	return <svg width={1080} height={1920} style={{position: 'absolute'}}>
		{Array.from({length: 95}, (_, i) => { const v = 1500 + random('v' + i) * 900, l = 45 + random('l' + i) * 50, y = ((random('y' + i) * 2100 + t * v) % 2100) - 120, x = random('x' + i) * 1250 - y * 0.12; return <path key={i} d={`M${x} ${y} l${-l * 0.12} ${l}`} stroke="#CFE2FF" strokeWidth={3.5} strokeLinecap="round" opacity={0.22 + 0.3 * random('o' + i)} />; })}
		{Array.from({length: 26}, (_, i) => { const q = (t * 2.2 + random('q' + i)) % 1, x = random('sx' + i + Math.floor(t * 2.2 + random('q' + i))) * 1080, y = 1590 + random('sy' + i) * 290; return <ellipse key={i} cx={x} cy={y} rx={6 + q * 26} ry={2 + q * 8} fill="none" stroke="#DCEBFF" strokeWidth={3} opacity={0.6 * (1 - q)} />; })}
	</svg>;
};
const Gota = ({y}: {y: number}) => <g fill="#BFD9FF" opacity=".8">{[-1, 1].map((d) => <path key={d} d={`M${d * 30} ${y} q${d * 14} -20 ${d * 26} -14`} stroke="#BFD9FF" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>;

/** Remate de frente: quien tira, adónde va y qué hace el portero. */
type TiroP = {q: Quien; g: number; dest: [number, number]; meta?: Quien; vuelo?: number; palo?: number; para?: boolean; lejos?: boolean; desde?: number};
export const Tiro = ({q, g, dest, meta = 'meta', vuelo = -1, palo, para, lejos, desde = 0}: TiroP) => {
	const t = useT(), golpe = (palo ?? g) - (lejos ? 0.5 : 0.38), z = lejos ? 0.66 : 0.86, ox = lejos ? 285 : 190, oy = lejos ? 30 : 20;
	const S = ([x, y]: [number, number]): [number, number] => [ox + x * z, oy + y * z];
	const pie: [number, number] = [330, 452], fin = S(dest), lar = S([dest[0] - 30, 62]);
	const u = tramo(t, golpe, palo ?? g), w = palo ? tramo(t, palo, g) : 0, tras = Math.max(0, t - g);
	const a = palo ? lar : fin;
	let bx = pie[0] + (a[0] - pie[0]) * u, by = pie[1] + (a[1] - pie[1]) * u - Math.sin(u * Math.PI) * 45;
	if (palo && t >= palo) { bx = lar[0] + (fin[0] - lar[0]) * w; by = lar[1] + (fin[1] - lar[1]) * w; }
	if (!para && tras) by = Math.min(fin[1] + tras * tras * 700, S([0, 350])[1]);
	if (para && tras) { bx = fin[0] + tras * 420; by = fin[1] - Math.sin(Math.min(1, tras * 1.6) * Math.PI) * 60 + tras * 220; }
	const pose = t < golpe - 0.3 ? (t - desde < 0.55 && !lejos ? quieto(t) : corre(t)) : t < g + 0.12 ? tira(tramo(t, golpe - 0.14, golpe + 0.1)) : para ? lamenta() : celebra(t - g);
	const vu = tramo(t, golpe + 0.08, g + 0.05);
	return <>
		<Cuadro>
			<path d={`M-10 ${S([0, 366])[1]} H910 V510 H-10Z`} fill={C.cesped} />
			<path d={`M-10 ${S([0, 366])[1] + 3} H910`} stroke="#fff" strokeWidth={5} opacity=".7" />
			{!lejos && <ellipse cx={330} cy={466} rx={12} ry={5} fill="#fff" opacity=".8" />}
			<g transform={`translate(${palo ? sacudida(t, palo, 12) : 0} 0) translate(${ox} ${oy}) scale(${z})`}>
				<Porteria gol={para ? 999 : g} />
				<Persona q={meta} x={450 + vuelo * 165 * vu} y={368 - 40 * Math.sin(vu * Math.PI * 0.75)} k={0.62} pose={t < golpe ? quieto(t * 2) : vuela(vu, vuelo)} />
			</g>
			{palo && t > palo && t < palo + 0.35 && <g transform={`translate(${lar[0]} ${lar[1]})`}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -34 V-66" stroke={C.oro} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>}
			<Persona q={q} x={205 - (1 - tramo(t, desde, golpe - 0.1)) * (lejos ? 120 : 50)} y={486} k={0.94} pose={pose} />
			{u < 1 && u > 0 && <path d={`M${pie[0]} ${pie[1]} L${bx} ${by}`} stroke={C.oro} strokeWidth={10} strokeDasharray="20 13" strokeLinecap="round" opacity=".8" />}
			<Balon x={bx} y={by} r={31 - (palo ? Math.max(u, w) : u) * 11} g={t * 620} />
			{t < golpe - 0.05 && <g transform="translate(330 470)"><Gota y={0} /></g>}
		</Cuadro>
		<g transform={`translate(205 474) scale(${muelle(t, desde + 0.1, 11)})`}><Placa x={0} y={0} w={GENTE[q].nombre.length * 22 + 50} s={33} fondo={GENTE[q].kit === 'espanyol' ? '#1B57B0' : GENTE[q].kit === 'racing' ? '#0F6B3A' : C.carmesi}>{GENTE[q].nombre}</Placa></g>
	</>;
};
export const Gol = ({a, n}: {a: number; n: string}) => { const t = useT(), p = muelle(t, a + 0.05, 9); return t < a ? null : <g transform={`translate(700 404) rotate(-5) scale(${p * 0.8})`}><rect x={-165} y={-66} width={330} height={132} rx={24} fill={C.oro} stroke={N} strokeWidth={9} /><T x={0} y={36} s={102} c={N}>{n}</T></g>; };

const Gancho = () => <Titulo fijo tam={172}><Oro>¡9 GOLES!</Oro></Titulo>;
const Portada = () => {
	const t = useT();
	return <Lienzo>
		<Persona q="raphinha" x={150} y={486} k={1} pose={celebra(t)} /><Persona q="lamine" x={750} y={486} k={1} pose={celebra(t + 0.22)} />
		{Array.from({length: 9}, (_, i) => <Balon key={i} x={355 + (i % 3) * 95} y={130 + Math.floor(i / 3) * 105 - Math.abs(Math.sin(t * 6 + i * 0.7)) * 16} r={41} g={i * 40 + t * 90} />)}
	</Lienzo>;
};
const E1: FC<P> = () => <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} fijo={useT() < 0.03} /></>;

const E2: FC<P> = ({v}) => {
	const t = useT(), r = cuando(v, 'contra');
	return <>
		{t < r ? <Titulo tam={98}>EL PARTIDO<br /><Oro>MÁS GOLEADOR</Oro></Titulo> : <Titulo a={r} tam={112}>BARÇA <Oro>vs</Oro> RACING</Titulo>}
		<Lienzo>
			{(['olmo', 'lamine', 'raphinha', 'cancelo', 'jesus'] as Quien[]).map((q, i) => { const w = tramo(t, r - 0.1, r + 0.35), x0 = 90 + i * 180, x1 = 65 + i * 88; return <Persona key={q} q={q} x={x0 + (x1 - x0) * w + (1 - muelle(t, i * 0.07, 12)) * -500} y={486} k={0.98 - 0.16 * w} pose={quieto(t + i)} />; })}
			{t > r - 0.1 && (['maguette', 'zabiri', 'villalibre'] as Quien[]).map((q, i) => <Persona key={q} q={q} x={600 + i * 118 + (1 - muelle(t, r + i * 0.08, 12)) * 500} y={486} k={0.82} pose={{...quieto(t + i), cara: 'serio'}} />)}
		</Lienzo>
		<Fuente>LaLiga, jornada 6 · 16 sep 2026 · Camp Nou</Fuente>
		<Roberto s="r02-c06" />
	</>;
};
const E3: FC<P> = ({v}) => {
	const t = useT(), p = cuando(v, 'larguero') + 0.1, g = cuando(v, 'adentro') + 0.1;
	return <>
		{t < p ? <Titulo tam={165}><Oro>8'</Oro></Titulo> : t < g ? <Titulo a={p} tam={128}>¡LARGUERO…</Titulo> : <Titulo a={g} tam={108}><Oro>…Y ADENTRO!</Oro></Titulo>}
		<Lienzo>
			<Tiro q="cancelo" g={g} palo={p} dest={[560, 300]} lejos vuelo={-1} />
			<g opacity={t < p ? muelle(t, cuando(v, 'lejísimos') - 0.1) : 0}><Placa x={690} y={440} w={330} s={38} fondo={C.oro} c={N}>¡LEJÍSIMOS!</Placa></g>
			<Gol a={g + 0.15} n="1-0" />
		</Lienzo>
		<Confeti a={g} />
		<Fuente>Recreación aproximada · Fuentes: Racinguismo, Football España</Fuente>
		{t < g ? <Roberto s="r02-c03" /> : <Roberto s="r01-c04" a={g} />}
	</>;
};
const E4: FC<P> = ({v}) => {
	const t = useT(), g1 = cuando(v, '2-0') + 0.05, m = cuando(v, 'Maguette') - 0.05, g2 = cuando(v, 'Racing') + 0.15;
	return <>
		{t < m ? <Titulo tam={120}><Oro>25'</Oro> PENALTI</Titulo> : <Titulo a={m} tam={120}><Oro>30'</Oro> RACING</Titulo>}
		<Lienzo>
			{t < m ? <><Tiro q="raphinha" g={g1} dest={[690, 250]} vuelo={-1} /><Gol a={g1} n="2-0" /></> : <><Tiro q="maguette" g={g2} dest={[250, 200]} meta="metaB" vuelo={1} desde={m} /><Gol a={g2} n="2-1" /></>}
		</Lienzo>
		<Fuente>Recreación aproximada · Fuente: ESPN</Fuente>
		{t < g2 ? <Roberto s="r02-c06" /> : <Roberto s="r04-c03" a={g2} />}
	</>;
};
const E5: FC<P> = ({v}) => {
	const t = useT(), g1 = cuando(v, 'propia') + 0.25, o = cuando(v, 'Olmo') - 0.15, pa = cuando(v, 'pasa'), ra = cuando(v, 'Raphinha'), g2 = cuando(v, '4-1') + 0.05;
	const b = pista(t, [[g1 - 0.75, -40, 240], [g1 - 0.3, 400, 300], [g1, 560, 215]]), tras = Math.max(0, t - g1);
	const A: [number, number] = [300, 225], R: [number, number] = [640, 330];
	const c = pista(t, [[pa, A[0] + 38, A[1]], [ra + 0.15, R[0] + 30, R[1]], [g2 - 0.28, R[0] + 34, R[1]], [g2, 908, 225]]);
	const ro = pista(t, [[pa - 0.2, 480, 430], [ra + 0.15, ...R]]);
	return <>
		{t < o ? <Titulo tam={98}><Oro>36'</Oro> GOL EN<br />PROPIA PUERTA</Titulo> : t < g2 ? <Titulo a={o} tam={165}><Oro>42'</Oro></Titulo> : <Titulo a={g2} tam={150}><Oro>¡GOOOL!</Oro></Titulo>}
		<Lienzo>
			{t < o ? <>
				<Cuadro>
					<path d="M-10 366 H910 V510 H-10Z" fill={C.cesped} /><Porteria gol={g1} />
					<Persona q="meta" x={640} y={376} k={0.72} pose={t < g1 - 0.3 ? quieto(t * 2) : {...vuela(tramo(t, g1 - 0.2, g1 + 0.1), 0), giro: 12}} />
					<Persona q="villalibre" x={400} y={480} k={0.9} pose={t < g1 - 0.45 ? corre(t) : t < g1 + 0.1 ? tira(tramo(t, g1 - 0.45, g1 - 0.15)) : lamenta()} />
					<Balon x={b[0]} y={Math.min(b[1] + tras * tras * 600, 345)} r={26} g={t * 600} />
				</Cuadro>
				<Placa x={330} y={474} w={270} s={33} fondo="#0F6B3A">VILLALIBRE</Placa><Gol a={g1} n="3-1" />
			</> : <>
				<Cancha>
					<Estela de={A} a={R} p={tramo(t, pa, ra + 0.15)} /><Estela de={R} a={[908, 225]} p={tramo(t, g2 - 0.28, g2)} c="#fff" />
					<Persona q="zabiri" x={470} y={165} k={0.3} pose={quieto(t)} /><Persona q="villalibre" x={560} y={470} k={0.3} pose={corre(t)} /><Persona q="maguette" x={735} y={200} k={0.3} pose={quieto(t)} />
					<Persona q="meta" x={850} y={300} k={0.34} pose={t < g2 - 0.28 ? quieto(t) : vuela(tramo(t, g2 - 0.25, g2), 1)} />
					<Persona q="olmo" x={A[0] - 40} y={A[1] + 15} k={0.46} pose={t < pa - 0.2 ? corre(t) : tira(tramo(t, pa - 0.15, pa + 0.1))} />
					<Persona q="raphinha" x={ro[0] - 35} y={ro[1] + 18} k={0.46} pose={t < ra + 0.15 ? corre(t) : t < g2 + 0.1 ? tira(tramo(t, g2 - 0.42, g2 - 0.2)) : celebra(t - g2)} />
					<Balon x={c[0]} y={c[1]} r={17} g={t * 600} />
				</Cancha>
				<Placa x={A[0] - 40} y={A[1] + 50} w={220} s={31}>DANI OLMO</Placa>{t > ra - 0.1 && <Placa x={R[0] - 35} y={R[1] + 52} w={215} s={31}>RAPHINHA</Placa>}
				{t > g2 && <g transform="translate(-400 -4)"><Gol a={g2 + 0.1} n="4-1" /></g>}
			</>}
		</Lienzo>
		<Confeti a={g2} />
		<Fuente>Recreación aproximada · Fuente: Infobae</Fuente>
		{t < o ? <Roberto s="r02-c03" /> : t < g2 ? <Roberto s="r02-c06" a={o} /> : <Roberto s="r01-c01" a={g2} />}
	</>;
};
const E6: FC<P> = ({v}) => {
	const t = useT(), g = cuando(v, 'falló') + 0.1;
	return <>
		{t < g ? <Titulo tam={120}>PENALTI…</Titulo> : <Titulo a={g} tam={140}><span style={{color: '#FF4A62'}}>¡FALLADO!</span></Titulo>}
		<Lienzo>
			<Tiro q="lamine" g={g} dest={[650, 235]} vuelo={1} para />
			<g transform={`translate(760 120) scale(${muelle(t, g + 0.1, 9)})`}><circle r={66} fill={C.rojo} stroke="#fff" strokeWidth={9} /><path d="M-25 -25 L25 25 M25 -25 L-25 25" stroke="#fff" strokeWidth={18} strokeLinecap="round" /></g>
		</Lienzo>
		<Fuente>Recreación aproximada · Fuente: Oeste Ideas</Fuente>
		{t < g ? <Roberto s="r02-c03" /> : <Roberto s="r01-c05" a={g} />}
	</>;
};
const E7: FC<P> = ({v}) => {
	const t = useT(), g1 = cuando(v, '4-2') + 0.05, m = cuando(v, 'Pero') - 0.05, g2 = cuando(v, 'Raphinha') + 0.3, tr = cuando(v, 'triplete');
	return <>
		{t < m ? <Titulo tam={120}><Oro>65'</Oro> RACING</Titulo> : t < tr ? <Titulo a={m} tam={120}><Oro>67'</Oro> PENALTI</Titulo> : <Titulo a={tr} tam={150}><Oro>¡TRIPLETE!</Oro></Titulo>}
		<Lienzo>
			{t < m ? <><Tiro q="zabiri" g={g1} dest={[640, 180]} meta="metaB" vuelo={-1} /><Gol a={g1} n="4-2" /></> : <>
				<Tiro q="raphinha" g={g2} dest={[240, 260]} vuelo={1} desde={m} />
				{t < tr ? <Gol a={g2} n="5-2" /> : [0, 1, 2].map((i) => <g key={i} transform={`translate(${470 + i * 150} 235) scale(${muelle(t, tr + i * 0.12, 8)})`}><circle r={70} fill={C.oro} stroke={N} strokeWidth={8} /><Balon x={0} y={0} r={52} g={t * 90} /></g>)}
			</>}
		</Lienzo>
		<Confeti a={g2} />
		<Fuente>Recreación aproximada · Fuente: ESPN</Fuente>
		{t < m ? <Roberto s="r04-c03" /> : t < g2 ? <Roberto s="r02-c03" a={m} /> : <Roberto s="r01-c04" a={g2} />}
	</>;
};
const E8: FC<P> = ({v}) => {
	const t = useT(), g1 = cuando(v, 'sexto') + 0.1, m = cuando(v, 'al') - 0.15, g2 = cuando(v, '7-2') + 0.05;
	return <>
		{t < m ? <Titulo tam={165}><Oro>79'</Oro></Titulo> : t < g2 ? <Titulo a={m} tam={165}><Oro>89'</Oro></Titulo> : <Titulo a={g2} tam={170}><Oro>¡7-2!</Oro></Titulo>}
		<Lienzo>{t < m ? <><Tiro q="jesus" g={g1} dest={[250, 300]} vuelo={1} /><Gol a={g1} n="6-2" /></> : <><Tiro q="lamine" g={g2} dest={[690, 150]} vuelo={-1} desde={m} /><Gol a={g2} n="7-2" /></>}</Lienzo>
		<Confeti a={g2} />
		<Fuente>Recreación aproximada · Fuente: ESPN</Fuente>
		{t < g2 ? <Roberto s="r02-c06" /> : <Roberto s="r01-c01" a={g2} />}
	</>;
};
/** Goles del Barça en sus 18 partidos, en orden de fecha. */
const GOLES = [5, 2, 5, 5, 4, 7, 3, 3, 5, 1, 6, 2, 3, 5, 2, 4, 6, 3];
const E9: FC<P> = ({v}) => {
	const t = useT(), a = cuando(v, '71') - 0.1, f = cuando(v, 'partidos'), nin = cuando(v, 'ninguna') - 0.05, e = cuando(v, 'esa') - 0.02;
	if (t >= e) return <><Gancho /><Portada /><Roberto s="r02-c03" a={-1} /></>;
	return <>
		<Titulo tam={104}><Oro>{Math.round(tramo(t, a - 0.3, f) * 71)} GOLES</Oro><br />EN 18 PARTIDOS</Titulo>
		<Lienzo>
			{GOLES.map((g, i) => { const k = muelle(t, 0.1 + i * ((f - 0.1) / 18), 13), top = i === 5, on = t > nin; return <g key={i} transform={`translate(${26 + i * 50} 0)`} opacity={on && !top ? 0.4 : 1}>
				<rect x={-20} y={470 - g * 52 * k} width={40} height={g * 52 * k} rx={8} fill={top ? C.oro : i % 2 ? C.rojo : C.cielo} stroke={N} strokeWidth={5} /><T x={0} y={460 - g * 52 * k} s={33}>{k > 0 ? g : ''}</T>
			</g>; })}
			<path d="M0 472 H900" stroke={C.hueso} strokeWidth={6} />
			<g transform={`translate(276 42) scale(${muelle(t, nin, 9)})`}><Placa x={0} y={0} w={300} s={40} fondo={C.oro} c={N}>7-2 RACING</Placa></g>
		</Lienzo>
		<Fuente>Goles del Barça en LaLiga 2026/27, al cierre de 2026 · Fuente: AFP</Fuente>
		<Roberto s="r08-c03" />
	</>;
};

const ESC = [E1, E2, E3, E4, E5, E6, E7, E8, E9];
const s = (e: number, w: string, d = 0) => inicios[e] / FPS + cuando(V[e], w) + d;
/** Marcador fijo: [segundo del video, Barça, Racing]. */
const MARCA: [number, number, number][] = [[inicios[2] / FPS, 0, 0], [s(2, 'adentro', 0.1), 1, 0], [s(3, '2-0', 0.05), 2, 0], [s(3, 'Racing', 0.15), 2, 1], [s(4, 'propia', 0.25), 3, 1], [s(4, '4-1', 0.05), 4, 1], [s(6, '4-2', 0.05), 4, 2], [s(6, 'Raphinha', 0.3), 5, 2], [s(7, 'sexto', 0.1), 6, 2], [s(7, '7-2', 0.05), 7, 2]];
const Fijo = () => {
	const t = useT();
	if (t < MARCA[0][0] || t >= inicios[8] / FPS) return null;
	const m = MARCA.filter((q) => t >= q[0]).pop()!, p = muelle(t, m[0], 9);
	return <svg width={1080} height={300} style={{position: 'absolute'}}><g transform={`translate(510 200) scale(${0.85 + 0.15 * p})`}><rect x={-270} y={-40} width={540} height={80} rx={20} fill="#071230" stroke={C.oro} strokeWidth={6} /><T x={-95} y={15} s={42} a="end">BARÇA</T><T x={0} y={18} s={54} c={C.oro}>{m[1]} – {m[2]}</T><T x={95} y={15} s={42} a="start">RACING</T></g></svg>;
};
const SFX: [number, string, string, number, number][] = [
	// escena, palabra, efecto, volumen, desfase
	[0, 'diluvio', 'ding', 0.2, 0], [1, 'contra', 'pop', 0.3, 0], [2, 'larguero', 'reja', 0.5, 0.1], [2, 'adentro', 'publico', 0.6, 0.1], [3, 'Penalti', 'silbato', 0.13, 0], [3, '2-0', 'publico', 0.45, 0.05], [3, 'Racing', 'pop', 0.4, 0.15],
	[4, 'propia', 'error', 0.25, 0.25], [4, '4-1', 'publico', 0.55, 0.05], [5, 'falló', 'error', 0.3, 0.1], [6, '4-2', 'pop', 0.4, 0.05], [6, 'penalti', 'silbato', 0.13, 0], [6, 'Raphinha', 'publico', 0.55, 0.3], [6, 'triplete', 'ding', 0.3, 0],
	[7, 'sexto', 'publico', 0.45, 0.1], [7, '7-2', 'publico', 0.6, 0.05], [8, 'ninguna', 'ding', 0.25, 0],
];
export const Short04 = () => {
	fijarTotal(TOTAL);
	return (
		<AbsoluteFill style={{background: C.noche}}>
			<Fondo /><Lluvia />
			{ESC.map((E, i) => (
				<Sequence key={i} from={inicios[i]} durationInFrames={largos[i]} premountFor={i ? 20 : 0}>
					<E v={V[i]} />
					<Subs v={V[i]} />
					<Audio src={staticFile(`voz/04/${i + 1}.wav`)} />
				</Sequence>
			))}
			<Fijo />
			{inicios.slice(1).map((f) => <Sequence key={f} from={f - 6} layout="none"><Audio src={staticFile('audio/whoosh.wav')} volume={0.22} /></Sequence>)}
			{SFX.map(([e, w, a, vol, d], i) => <Sequence key={i} from={Math.round(s(e, w, d) * FPS)} layout="none"><Audio src={staticFile(`audio/${a}.wav`)} volume={vol} /></Sequence>)}
			<Audio src={staticFile('audio/lluvia.wav')} loop volume={0.1} />
			<Audio src={staticFile('audio/musica.wav')} loop volume={0.12} />
		</AbsoluteFill>
	);
};
