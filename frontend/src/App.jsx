import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Adoption from './pages/Adoption';
import PetDetails from './pages/PetDetails';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import LostAndFound from './pages/LostAndFound';
import Login from './pages/Login';
import Register from './pages/Register';
// import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/adopt" element={<Adoption />} />
            <Route path="/adopt/:id" element={<PetDetails />} />
            <Route path="/report-lost" element={<ReportLost />} />
            <Route path="/report-found" element={<ReportFound />} />
            <Route path="/lost-and-found" element={<LostAndFound />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            {/* <Route path="/admin" element={<Admin />} /> */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;