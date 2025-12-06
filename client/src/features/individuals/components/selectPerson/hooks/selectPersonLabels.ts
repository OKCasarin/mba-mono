import { useTranslationContext } from "../../../../../providers/translation/provider/TranslationProvider";

export function useSelectPersonLabels() {
  const { translation } = useTranslationContext();
  
  const placeholder = translation.formatMessage({ id: 'individuals_select_person' });
  const searchPlaceholder = translation.formatMessage({ id: 'individuals_search_by_name' });

  return {
    placeholder,
    searchPlaceholder,
  }
}