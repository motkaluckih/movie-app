import { BrowserRouter, Route, Routes } from "react-router";
import { MainPage } from "../pages/mainPage";
import { Footer } from "../widgets/Footer";
import { Header } from "../widgets/Header";
import { DetailMoviePage } from "@/pages/DetailMoviePage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/movie/:id" element={<DetailMoviePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
