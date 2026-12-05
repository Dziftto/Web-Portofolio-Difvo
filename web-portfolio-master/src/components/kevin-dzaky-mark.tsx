import React from "react";

import { DifvoLogo, getDifvoLogoSVG } from "./difvo-logo";

export function KevinDzakyMark(props: React.ComponentProps<"svg">) {
  return <DifvoLogo {...props} />;
}

export function getMarkSVG(color: string) {
  return getDifvoLogoSVG(color);
}
