import {Config} from '@remotion/cli/config';

// A frame of the flat SVG scene renders fast; keep a generous timeout anyway.
Config.setDelayRenderTimeoutInMilliseconds(300000);
