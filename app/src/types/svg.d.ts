declare module "*.svg" {
  import type { FC } from "react";
  import type { SvgProps } from "react-native-svg";

  interface ArtSvgProps extends SvgProps {
    shadowColor: string;
    trackColor: string;
  }

  const ArtSvg: FC<ArtSvgProps>;
  export default ArtSvg;
}
