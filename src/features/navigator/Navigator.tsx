import { useTranslationContext } from "../../services/translation/provider/TranslationProvider";
import { Nav } from "./Navigator.styles";
import { LanguageSelector } from "./components/languageSelector/LanguageSelector";
import { PathButton } from "./components/pathButton/PathButton";

export function Navigator() {
  const { translation } = useTranslationContext();

  return (
    <Nav.container>
      <PathButton path="/" label={translation.formatMessage({ id: 'home' })}/>
      <PathButton path="/list" label={translation.formatMessage({ id: 'list' })}/>
      <PathButton path="/filter" label={translation.formatMessage({ id: 'filter' })}/>
      <LanguageSelector />
    </Nav.container>
  )
}