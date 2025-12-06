import { useTranslationContext } from "../../../providers/translation/provider/TranslationProvider";
import { PathButtonProps } from "../components/pathButton/PathButton.types";
import { NavigatorPaths } from "./navigatorPaths.types";

export function useNavigatorPaths(): NavigatorPaths {
  const { translation } = useTranslationContext();

  const homeButtonLabel: PathButtonProps = {
    path: '/',
    label: translation.formatMessage({ id: 'nav_home'}),
  };

  const listButtonLabel: PathButtonProps = {
    path: '/taxons',
    label: translation.formatMessage({ id: 'nav_taxons' }),
  };

  const filterButtonLabel: PathButtonProps = {
    path: '/individuals',
    label: translation.formatMessage({ id: 'nav_individuals' }),
  };

  const pathButtons = [
    homeButtonLabel,
    listButtonLabel,
    filterButtonLabel,
  ];

  return {
    pathButtons,
  }
}