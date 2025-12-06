import { Languages } from "../providers/translation/service/translationService.types";
import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";

export const messages = {
  [Languages.EN]: en,
  [Languages.ES]: es,
  [Languages.PT]: pt,
}