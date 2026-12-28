declare module "*.svg" {
	import type { ReactElement, SVGProps } from "react";

	export default function Svg(props: SVGProps<SVGSVGElement>): ReactElement;
}

declare module "*.svg?file" {
	const url: string;
	export default url;
}
