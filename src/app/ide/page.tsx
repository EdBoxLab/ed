import App from './App';
import { ThemeProvider } from '../../lib/contexts/ThemeContext';

export default function IDEPage() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}
