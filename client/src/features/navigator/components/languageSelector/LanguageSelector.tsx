import { Language } from "@mui/icons-material";
import { Popover } from "@mui/material";
import LanguageSelectorStyled from "./LanguageSelector.styles";
import { useLanguageSelectorViewModel } from "./hooks/languageSelectorViewModel";

export function LanguageSelector() {
  const { 
    anchorEl,
    id,
    languageButtons,
    open,
    handleClick,
    handleClose
  } = useLanguageSelectorViewModel();

  return (
    <div style={{ color: 'white' }}>
      
      <LanguageSelectorStyled.icon onClick={handleClick}>
        <Language />
      </LanguageSelectorStyled.icon>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <LanguageSelectorStyled.container>
          {languageButtons.map((languageButton) => 
            <LanguageSelectorStyled.button onClick={languageButton.onClick}>
              {languageButton.label}
            </LanguageSelectorStyled.button>
          )}
        </LanguageSelectorStyled.container>
      </Popover>
    </div>
  );
}