import type { SandboxServerRequest, SandboxServerRequestResult } from "./types";

export async function renderLinuxPreview(
	request: SandboxServerRequest,
	rawUrl: string,
	documentResponse: { html: string; status: number },
): Promise<SandboxServerRequestResult> {
	const token = crypto.randomUUID();
	const frame = document.createElement("iframe");
	frame.sandbox.add("allow-scripts", "allow-forms");
	frame.style.cssText =
		"position:fixed;left:-10000px;top:0;width:1280px;height:800px;border:0";
	try {
		const rendered = await new Promise<string>((resolve, reject) => {
			const finish = (error?: Error, html?: string) => {
				clearTimeout(timer);
				window.removeEventListener("message", receive);
				if (error) reject(error);
				else if (html !== undefined) resolve(html);
			};
			const receive = (event: MessageEvent) => {
				if (event.source !== frame.contentWindow || event.origin !== "null")
					return;
				const { type, capture, html } = event.data ?? {};
				if (
					type !== "memorall-preview-capture" ||
					capture !== token ||
					typeof html !== "string"
				)
					return;
				finish(undefined, html.slice(0, 512 * 1024));
			};
			const timer = window.setTimeout(
				() =>
					finish(
						new Error("The Linux preview did not return a rendered document."),
					),
				request.timeoutMs ?? 20_000,
			);
			window.addEventListener("message", receive);
			const csp =
				"default-src 'none'; script-src 'unsafe-inline' data:; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'";
			const policy = `<meta http-equiv="Content-Security-Policy" content="${csp}">`;
			const doctype =
				/^\s*<!doctype[^>]*>/i.exec(documentResponse.html)?.[0] ?? "";
			frame.srcdoc =
				doctype +
				policy +
				documentResponse.html.slice(doctype.length) +
				`<script data-memorall-capture>addEventListener("load", () => setTimeout(() => {
						const html = document.documentElement.cloneNode(true);
						html.querySelector("script[data-memorall-capture]")?.remove();
						parent.postMessage({type:"memorall-preview-capture", capture:${JSON.stringify(token)},
							html:html.outerHTML.slice(0, 524288)}, "*");
					}, 100), { once: true });</script>`;
			document.body.appendChild(frame);
		});
		const contentType = "text/html; charset=utf-8";
		return {
			port: request.port,
			url: rawUrl,
			status: documentResponse.status,
			ok: documentResponse.status >= 200 && documentResponse.status < 300,
			contentType,
			responseType: "html",
			headers: { "content-type": contentType },
			body: rendered,
		};
	} finally {
		frame.remove();
	}
}
