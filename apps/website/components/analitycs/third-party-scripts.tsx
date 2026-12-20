import { useEffect } from "react";

const GTM_ID = "GTM-PWBFB2V2";
const GA_ID = "G-0RTZ5EPB26";

function injectScript(
	id: string,
	attrs: { src?: string; inline?: string; async?: boolean },
) {
	if (document.getElementById(id)) return;
	const script = document.createElement("script");
	script.id = id;
	if (attrs.async) {
		script.type = "text/javascript";
		script.async = true;
		script.defer = true;
	}
	if (attrs.src) script.src = attrs.src;
	if (attrs.inline) script.textContent = attrs.inline;
	document.body.appendChild(script);
}

/**
 * HubSpot tracking, Google Tag Manager and Google Analytics.
 *
 * GTM/GA load after hydration like the `@next/third-parties/google`
 * components did (next/script "afterInteractive"). HubSpot is injected at the
 * same point instead of being server-rendered in <head>: its tracker rewrites
 * link hrefs, and running before hydration caused hydration mismatches.
 */
export function ThirdPartyScripts() {
	useEffect(() => {
		injectScript("hs-script-loader", {
			src: "//js-eu1.hs-scripts.com/147033433.js",
			async: true,
		});
		injectScript("_next-gtm-init", {
			inline: `
      (function(w,l){
        w[l]=w[l]||[];
        w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
      })(window,'dataLayer');`,
		});
		injectScript("_next-gtm", {
			src: `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`,
		});
		injectScript("_next-ga-init", {
			inline: `
          window['dataLayer'] = window['dataLayer'] || [];
          function gtag(){window['dataLayer'].push(arguments);}
          gtag('js', new Date());

          gtag('config', '${GA_ID}');`,
		});
		injectScript("_next-ga", {
			src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`,
		});
	}, []);

	return null;
}
