"use client";

import ReactGAModule from "react-ga4";

// react-ga4 is CommonJS (`exports.default = instance`). With this package's
// ESM ("type": "module") interop the default import can be the module object
// instead of the instance, so unwrap it.
const ReactGA =
	(ReactGAModule as unknown as { default?: typeof ReactGAModule }).default ??
	ReactGAModule;

const initializeGA = () => {
	// Replace with your Measurement ID
	// It ideally comes from an environment variable
	ReactGA.initialize("G-0RTZ5EPB26");

	// Don't forget to remove the console.log() statements
	// when you are done
};

interface Props {
	category: string;
	action: string;
	label: string;
}
const trackGAEvent = ({ category, action, label }: Props) => {
	console.log("GA event:", category, ":", action, ":", label);
	// Send GA4 Event
	ReactGA.event({
		category: category,
		action: action,
		label: label,
	});
};

export default initializeGA;
export { initializeGA, trackGAEvent };
