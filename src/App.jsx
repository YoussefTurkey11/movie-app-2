import { Route, Routes } from "react-router";
import "./App.css";
import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/movies/:id" element={<MovieDetails />} />p
        <Route path="*" element={<NotFound />} />p */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;
