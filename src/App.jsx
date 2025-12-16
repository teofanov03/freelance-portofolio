import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 1. IMPORT KOMPONENTE
import Header from './components/Header';
import Footer from './components/Footer';

// 2. IMPORT STRANICE
// Uvezite sve stranice koje smo kodirali
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';

// OPCIONALNO: 404 stranica za rute koje ne postoje
const NotFoundPage = () => (
  <div className="p-20 text-center text-3xl text-red-600 min-h-[50vh]">
    <h1 className="font-extrabold mb-4">404 - Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
  </div>
);


function App() {
  return (
    <Router>
      <Header />
      
      {/* 🛑 GLAVNI SADRŽAJ (MAIN): 
          pt-[72px] dodaje padding na vrhu kako bi se izbeglo da fiksni Header pokrije sadržaj.
          min-h-[calc(100vh-HeaderVisina-FooterVisina)] osigurava da se Footer uvek prikaže na dnu, čak i na kratkim stranicama. 
      */}
      <main className="pt-18 min-h-[calc(100vh - 400px)]"> 
        <Routes>
          {/* PRIMARNE RUTe */}
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
          {/* CATCH-ALL RUTA (404) */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      
      <Footer />
    </Router>
  );
}

export default App;