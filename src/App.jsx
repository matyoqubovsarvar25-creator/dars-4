import Header from "./components/Header";
import Home from "./pages/Home";
import { About } from "./pages/About";
import Footer from "./components/Footer";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
     
    </>
  );
}
export default App;

