import { useTranslationContext } from "../../providers/translation/provider/TranslationProvider";
import { Nav } from "./Navigator.styles";
import { LanguageSelector } from "./components/languageSelector/LanguageSelector";
import { PathButton } from "./components/pathButton/PathButton";
import { useNavigatorPaths } from "./hooks/navigatorPaths";

export function Navigator() {
  const { pathButtons } = useNavigatorPaths();

  return (
    <Nav.container>
      {
        pathButtons.map((pathButton) => <PathButton {...pathButton}/>)
      }
      <LanguageSelector />
    </Nav.container>
  )
}