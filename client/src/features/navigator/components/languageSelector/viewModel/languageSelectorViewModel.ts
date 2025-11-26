import React from "react";
import { useTranslationContext } from "../../../../../services/translation/provider/TranslationProvider";
import { Languages } from "../../../../../services/translation/translationService.types";
import { LanguageButtonProps, LanguageSelectorViewModel } from "./languageSelectorViewModel.types";

export function useLanguageSelectorViewModel(): LanguageSelectorViewModel {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const { translation, setLanguage } = useTranslationContext();
  
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(event.currentTarget);
  };

  function handleClose() {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const ptButton: LanguageButtonProps = {
    label: translation.formatMessage({ id: 'language_PT' }),
    onClick: () => setLanguage(Languages.PT),
  }

  const enButton: LanguageButtonProps = {
    label: translation.formatMessage({ id: 'language_EN' }),
    onClick: () => setLanguage(Languages.EN),
  }

  const languageButtons: Array<LanguageButtonProps> = [
    ptButton,
    enButton,
  ];

  return {
    anchorEl,
    id,
    languageButtons,  
    open,
    handleClick,
    handleClose,
  }
}