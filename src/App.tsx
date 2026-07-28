import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ArcanumPage } from "./pages/ArcanumPage";
import { HomePage } from "./pages/HomePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/arcanum/:id" element={<ArcanumPage />} />
      </Routes>
    </BrowserRouter>
  );
}
