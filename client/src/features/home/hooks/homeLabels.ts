import { useTranslationContext } from "../../../providers/translation/provider/TranslationProvider";

export function useHomeLabels() {
  const { translation } = useTranslationContext();

  const projectTitle = translation.formatMessage({ id: 'home_project_title' });
  const projectP1 = translation.formatMessage({ id: 'home_project_p1' });
  const projectP2 = translation.formatMessage({ id: 'home_project_p2' });
  const projectMonolith = translation.formatMessage({ id: 'home_project_monolith' });
  const projectDistributed = translation.formatMessage({ id: 'home_project_distributed' });
  const projectP3 = translation.formatMessage({ id: 'home_project_p3' });
  const authorTitle = translation.formatMessage({ id: 'home_author_title' });
  const authorP1 = translation.formatMessage({ id: 'home_author_p1' });
  const detailsP1 = translation.formatMessage({ id: 'home_details_p1' });
  const detailsP2 = translation.formatMessage({ id: 'home_details_p2' });

  return {
    projectTitle,
    projectP1,
    projectP2,
    projectP3,
    projectMonolith,
    projectDistributed,
    authorTitle,
    authorP1,
    detailsP1,
    detailsP2,
  }
}