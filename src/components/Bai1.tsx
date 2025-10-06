import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

interface QuocGia {
  name: { common: string; official: string };
  flags: { png: string };
  population: number;
  region: string;
  subregion?: string;
  capital?: string[];
  area?: number;
  languages?: { [key: string]: string };
  currencies?: { [key: string]: { name: string; symbol: string } };
}

export function DanhSachQuocGia() {
  const [dsQuocGia, setDsQuocGia] = useState<QuocGia[]>([]);
  const [timKiem, setTimKiem] = useState("");

  // gọi api lấy dữ liệu
  useEffect(() => {
    axios
      .get("https://restcountries.com/v3.1/all?fields=name,flags,population,region")
      .then((res) => {
        setDsQuocGia(res.data);
      })
      .catch((err) => {
        console.log("Lỗi khi lấy dữ liệu:", err);
      });
  }, []);

  // lọc danh sách theo ô tìm kiếm
  const dsLoc = dsQuocGia.filter((qg) =>
    qg.name.common.toLowerCase().includes(timKiem.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tra cứu quốc gia</h2>
      <input
        type="text"
        placeholder="Tìm quốc gia..."
        value={timKiem}
        onChange={(e) => setTimKiem(e.target.value)}
        style={{
          padding: "8px",
          width: "250px",
          borderRadius: "5px",
          marginBottom: "20px",
        }}
      />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {dsLoc.map((qg, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <img src={qg.flags.png} alt={qg.name.common} width="100" />
            <h4>{qg.name.common}</h4>
            <p>Vùng: {qg.region}</p>
            <p>Dân số: {qg.population.toLocaleString()}</p>
            <Link to={`/bai1/${qg.name.common}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChiTietQuocGia() {
  const { tenqg } = useParams<{ tenqg: string }>();
  const [thongTin, setThongTin] = useState<QuocGia | null>(null);

  useEffect(() => {
    axios
      .get(`https://restcountries.com/v3.1/name/${tenqg}`)
      .then((res) => {
        setThongTin(res.data[0]);
      })
      .catch((err) => {
        console.log("Lỗi khi lấy chi tiết:", err);
      });
  }, [tenqg]);

  if (!thongTin) return <p>Đang tải dữ liệu...</p>;

  const ngonNgu = thongTin.languages
    ? Object.values(thongTin.languages).join(", ")
    : "Không rõ";

  const tienTe = thongTin.currencies
    ? Object.values(thongTin.currencies)
        .map((t) => `${t.name} (${t.symbol})`)
        .join(", ")
    : "Không rõ";

  return (
    <div style={{ padding: "20px" }}>
      <h2>Chi tiết: {thongTin.name.common}</h2>
      <img src={thongTin.flags.png} alt="quốc kỳ" width="150" />
      <p><b>Tên chính thức:</b> {thongTin.name.official}</p>
      <p><b>Vùng:</b> {thongTin.region}</p>
      <p><b>Vùng con:</b> {thongTin.subregion}</p>
      <p><b>Thủ đô:</b> {thongTin.capital?.[0]}</p>
      <p><b>Dân số:</b> {thongTin.population.toLocaleString()}</p>
      <p><b>Diện tích:</b> {thongTin.area?.toLocaleString()} km²</p>
      <p><b>Ngôn ngữ:</b> {ngonNgu}</p>
      <p><b>Tiền tệ:</b> {tienTe}</p>
      <Link to="/bai1">Quay lại</Link>
    </div>
  );
}
