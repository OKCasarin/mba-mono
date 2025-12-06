import { useTranslationContext } from "../../../providers/translation/provider/TranslationProvider";

export function useInidividualsFilterLabels() {
  const { translation } = useTranslationContext();

  const searchLabel = translation.formatMessage({ id: 'individuals_search' });
  const startDateLabel = translation.formatMessage({ id: 'individuals_start_date' });
  const endDateLabel = translation.formatMessage({ id: 'individuals_end_date' });

  return {
    searchLabel,
    startDateLabel,
    endDateLabel,
  }
}