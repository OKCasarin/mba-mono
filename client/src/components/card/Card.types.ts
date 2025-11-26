import { JSX } from "react";

export interface CardProps {
  title: string;
  subtitle?: string;
  children: JSX.Element;
}