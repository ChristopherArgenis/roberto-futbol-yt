import {Composition} from 'remotion';
import {Short01, TOTAL} from './Short01';
import {Short02, TOTAL as TOTAL02} from './Short02';
import {Short03, TOTAL as TOTAL03} from './Short03';
import {Personas} from './persona';
import {Short04, TOTAL as TOTAL04} from './Short04';
import {Short05, TOTAL as TOTAL05} from './Short05';
import {Short06, TOTAL as TOTAL06} from './Short06';
import {Short07, TOTAL as TOTAL07} from './Short07';
const base = {width: 1080, height: 1920, fps: 30};
export const Root = () => (
	<>
		<Composition id="Short01" component={Short01} {...base} durationInFrames={TOTAL} />
		<Composition id="Short02" component={Short02} {...base} durationInFrames={TOTAL02} />
		<Composition id="Short03" component={Short03} {...base} durationInFrames={TOTAL03} />
		<Composition id="Short04" component={Short04} {...base} durationInFrames={TOTAL04} />
		<Composition id="Short05" component={Short05} {...base} durationInFrames={TOTAL05} />
		<Composition id="Short06" component={Short06} {...base} durationInFrames={TOTAL06} />
		<Composition id="Short07" component={Short07} {...base} durationInFrames={TOTAL07} />
		<Composition id="Personas" component={Personas} width={1800} height={1100} fps={30} durationInFrames={1} />
	</>
);
