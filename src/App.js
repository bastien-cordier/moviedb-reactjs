import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Homepage from "./pages/Homepage.js";
import NotFound from "./pages/NotFound.js";
import Header from "./components/Header.js";
import MoviePage from "./pages/MoviePage.js";
import Footer from "./components/Footer.js";

/** Remonte en haut de page à chaque changement de route (sauf ancre #section). */
function ScrollToTop() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, search, hash]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/:id" element={<MoviePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
