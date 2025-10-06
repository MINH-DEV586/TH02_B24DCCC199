import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { DanhSachQuocGia, ChiTietQuocGia } from "./components/Bai1";
import Bai2 from "./components/Bai2";
import { TimPhim, ChiTietPhim } from "./components/Bai3";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: "#1976d2", padding: "10px" }}>
        <Link to="/bai1" style={{ color: "white", marginRight: "20px" }}>Bài 1</Link>
        <Link to="/bai2" style={{ color: "white", marginRight: "20px" }}>Bài 2</Link>
        <Link to="/bai3" style={{ color: "white" }}>Bài 3</Link>
      </div>

      <Routes>
        <Route path="/bai1" element={<DanhSachQuocGia />} />
        <Route path="/bai1/:tenqg" element={<ChiTietQuocGia />} />
        <Route path="/bai2" element={<Bai2 />} />
        <Route path="/bai3" element={<TimPhim />} />
        <Route path="/bai3/:id" element={<ChiTietPhim />} />
      </Routes>
    </BrowserRouter>
  );
}
