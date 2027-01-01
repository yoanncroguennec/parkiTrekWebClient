type BackgroundGlowProps = {
  backgroundColor: string;
  height: string;
  width: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
};

export const BACKGROUND_GLOWS: BackgroundGlowProps[] = [
  {
    backgroundColor: '#78A83C',
    height: '500px',
    width: '500px',
    left: '40%',
    top: '-250px',
  },
  {
    backgroundColor: '#164E63',
    height: '400px',
    width: '400px',
    right: '-200px',
    bottom: '-200px',
  },
];
