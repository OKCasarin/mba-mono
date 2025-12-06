import BackgroundStyled from "./Background.styles";
import { BackgroundProps } from "./Background.types";

const IMAGE_URL = 'background.jpg';

export function Background({ children }: BackgroundProps) {
  return (
    <BackgroundStyled.container style={{ backgroundImage: `url(${IMAGE_URL})`}}>
      {children}
    </BackgroundStyled.container>
  )
}