import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Portfolio from './pages/Portfolio';
import BlogPost from './pages/BlogPost';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div id="home" className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
