import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // اضافه شدن فوتر
import Home from './pages/Home';
import PromptDetails from './pages/PromptDetails';
import CreatePrompt from './pages/CreatePrompt';

function App() {
  return (
    <BrowserRouter>
      {/* هدر سایت */}
      <Navbar />

      {/* مسیرهای اصلی */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prompt/:id" element={<PromptDetails />} />
        <Route path="/create" element={<CreatePrompt />} />
      </Routes>

      {/* فوتر سایت */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;