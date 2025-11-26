import BoxStyled from "./Box.styles";
import { BoxProps } from "./Box.types";

export function Box({ children, height }: BoxProps) {
  return (
    <BoxStyled.container style={{ maxHeight: height}}>
      {children}
    </BoxStyled.container>
  )
}