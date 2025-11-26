import { createIntl } from 'react-intl';
import { AppStyled } from './App.styles';
import { Navigator } from './features/navigator/Navigator';
import { Routes } from './routes/Routes';
import { TranslationProvider } from './services/translation/provider/TranslationProvider';
import { Languages } from './services/translation/translationService.types';
import "./index.css";

function App() {

  const messages = {
    [Languages.EN]: {
      test: 'Test',
      home: 'Home',
      list: 'List',
      filter: 'Filter',
      language_PT: 'Portuguese',
      language_EN: 'English',
    },
    [Languages.PT]: {
      test: 'Teste',
      home: 'Página Inicial',
      list: 'Lista',
      filter: 'Filtro',
      language_PT: 'Português',
      language_EN: 'Inglês',
    }
  }

  return (
    <TranslationProvider messages={messages}>
      <AppStyled.container>
        <Navigator />
        <Routes />
      </AppStyled.container>
    </TranslationProvider>
  );
}

export default App;
