import type { CSSProperties } from "react";

// Same markup and inline styles as Next's default 404 (`next/error`), which is
// what the Next.js version of the site rendered for unknown routes.
const styles: Record<string, CSSProperties> = {
	error: {
		fontFamily:
			'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',
		height: "100vh",
		textAlign: "center",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
	},
	desc: { lineHeight: "48px" },
	h1: {
		display: "inline-block",
		margin: "0 20px 0 0",
		paddingRight: 23,
		fontSize: 24,
		fontWeight: 500,
		verticalAlign: "top",
	},
	h2: { fontSize: 14, fontWeight: 400, lineHeight: "28px" },
	wrap: { display: "inline-block" },
};

const css =
	"body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}";

export function NotFound() {
	return (
		<div style={styles.error}>
			<div style={styles.desc}>
				<style dangerouslySetInnerHTML={{ __html: css }} />
				<h1 className="next-error-h1" style={styles.h1}>
					404
				</h1>
				<div style={styles.wrap}>
					<h2 style={styles.h2}>This page could not be found.</h2>
				</div>
			</div>
		</div>
	);
}
