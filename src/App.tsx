import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';
import PreviewPage from './pages/PreviewPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <ResumeProvider>
      <BrowserRouter>
        <div className="page-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/build" element={<BuilderPage />} />
              <Route path="/preview" element={<PreviewPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ResumeProvider>
  );
}

export default App;
