import {Composition} from 'remotion';
import {Short01, TOTAL} from './Short01';
export const Root = () => (
	<Composition id="Short01" component={Short01} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />
);
