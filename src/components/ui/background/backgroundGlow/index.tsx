import { BackgroundGlowContainer } from './BackgroundGlow.Styles';

type Props = {
  backgroundColor: string;
  bottom?: string;
  height: string;
  left?: string;
  right?: string;
  top?: string;
  width: string;
};

export default function BackgroundGlow({
  backgroundColor,
  bottom,
  height,
  left,
  right,
  top,
  width,
}: Props) {
  return (
    <BackgroundGlowContainer
      backgroundColor={backgroundColor}
      bottom={bottom}
      height={height}
      left={left}
      right={right}
      top={top}
      width={width}
    />
  );
}
