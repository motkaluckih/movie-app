import { BrowserRouter, Route, Routes } from "react-router";
import { MainPage } from "../pages/main";
import { Footer } from "../widgets/Footer";
import { Header } from "../widgets/Header";
import { DetailMoviePage } from "@/pages/movie";
import { CollectionsPage } from "@/pages/collections";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/movie/:id" element={<DetailMoviePage />} />
        <Route path="/collections" element={<CollectionsPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
