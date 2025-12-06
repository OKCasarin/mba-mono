import React, { JSX } from "react";
import { TranslationContextProps } from "./TranslationProvider.types";
import { TranslationService } from "../service/translationService";
import { Languages, TranslationServiceInterface } from "../service/translationService.types";
import { setMaxListeners } from "events";
import { RawIntlProvider } from "react-intl";

interface TranslationProviderProps {
  messages: { [x: string]: Record<string, string> },
  children: JSX.Element,
}

export const TranslationContext = React.createContext<TranslationContextProps>({} as TranslationContextProps);
export const useTranslationContext = () => React.useContext(TranslationContext);

export function TranslationProvider({ messages, children }: TranslationProviderProps) {
  const [translationService, setTranslationService] = React.useState<TranslationServiceInterface>(
    new TranslationService(messages)
  );
  const provider = translationService.getProvider();
  const language = translationService.getCurrentLanguage();

  const setLanguage = (language: Languages) => {
    const translationInstance = new TranslationService(messages, language);
    setTranslationService(translationInstance);
  }

  const contextValue = React.useMemo(() => ({ translation: translationService, setLanguage }), [translationService]);

  return (
    <TranslationContext.Provider value={contextValue}>
      <RawIntlProvider value={provider} key={language}>
        {children}
      </RawIntlProvider>
    </TranslationContext.Provider>
  )
}