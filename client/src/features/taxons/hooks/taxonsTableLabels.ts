import { useTranslationContext } from "../../../providers/translation/provider/TranslationProvider";

export function useTaxonsTableLabels() {
  const { translation } = useTranslationContext();

  const id = translation.formatMessage({ id: 'taxon_id' });
  const rank = translation.formatMessage({ id: 'taxon_rank' });
  const name = translation.formatMessage({ id: 'taxon_scientific_name' });
  const parent = translation.formatMessage({ id: 'taxon_parent_name' });

  return [
    id, rank, name, parent,
  ]
}