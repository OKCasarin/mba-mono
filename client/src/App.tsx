import { AppStyled } from './App.styles';
import { Navigator } from './features/navigator/Navigator';
import { Routes } from './routes/Routes';
import { TranslationProvider } from './providers/translation/provider/TranslationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import "./index.css";
import { messages } from './translations';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LocalizationProvider } from '@mui/x-date-pickers';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <TranslationProvider messages={messages}>
          <AppStyled.container>
            <Navigator />
            <Routes />
          </AppStyled.container>
        </TranslationProvider>
      </LocalizationProvider>
    </QueryClientProvider>
  );
}

export default App;
