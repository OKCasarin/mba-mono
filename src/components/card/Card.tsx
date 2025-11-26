import CardStyled from "./Card.styles";
import { CardProps } from "./Card.types";

export function Card({ children, title }: CardProps) {
  return (
    <CardStyled.container>
      <CardStyled.title>{title}</CardStyled.title>
      {children}
    </CardStyled.container>
  );
}