import { JSX } from "react";
import { PathButtonProps } from "./PathButton.types";
import PathButtonStyled from "./PathButton.styles";

export function PathButton({path, label}: PathButtonProps): JSX.Element {
  const { pathname } = window.location;
  const classname = path === pathname ? 'selected' : undefined;

  return (
    <PathButtonStyled.container  href={path} className={classname}>
      {label}
    </PathButtonStyled.container>
  );
}