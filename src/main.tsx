import { createRoot } from 'react-dom/client';
import { Header } from './components/Header';
import './styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz de Golden Popcorn.');
}

createRoot(rootElement).render(<Header />);
