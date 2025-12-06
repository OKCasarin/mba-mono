import { useTranslationContext } from "../../../providers/translation/provider/TranslationProvider";

export function useIndividualsTableLabel() {
  const { translation } = useTranslationContext();

  const idLabel = translation.formatMessage({ id: 'individuals_id' });
  const familyLabel = translation.formatMessage({ id: 'individuals_family' });
  const scientificNameLabel = translation.formatMessage({ id: 'individuals_scientific_name' });
  const identifiedByLabel = translation.formatMessage({ id: 'individuals_identified_by' });
  const locationNameLabel = translation.formatMessage({ id: 'individual_location_name' });

  return [
    idLabel,
    familyLabel,
    scientificNameLabel,
    identifiedByLabel,
    locationNameLabel,
  ]
}