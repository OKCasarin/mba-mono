export interface LanguageButtonProps {
  label: string;
  onClick: () => void;
}

export interface LanguageSelectorViewModel {
  anchorEl: HTMLButtonElement | null;
  id: string | undefined;
  languageButtons: Array<LanguageButtonProps>;
  open: boolean;
  handleClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  handleClose: () => void;
}