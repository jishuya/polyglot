import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PolyglotApp from './pages/PolyglotApp';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PolyglotApp />} />
        <Route path="*" element={<PolyglotApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
