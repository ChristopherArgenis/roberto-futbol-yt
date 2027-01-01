import {Composition} from 'remotion';
import {Short01, TOTAL} from './Short01';
import {Short02, TOTAL as TOTAL02} from './Short02';
const base = {width: 1080, height: 1920, fps: 30};
export const Root = () => (
	<>
		<Composition id="Short01" component={Short01} {...base} durationInFrames={TOTAL} />
		<Composition id="Short02" component={Short02} {...base} durationInFrames={TOTAL02} />
	</>
);
