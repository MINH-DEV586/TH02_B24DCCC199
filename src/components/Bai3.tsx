import React, { useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

interface Phim {
  Title: string;
  Year: string;
  Poster: string;
  imdbID: string;
}

export function TimPhim() {
  const [tenPhim, setTenPhim] = useState("");
  const [dsPhim, setDsPhim] = useState<Phim[]>([]);
  const [dangTai, setDangTai] = useState(false);

  const timKiemPhim = () => {
    if (!tenPhim.trim()) return;
    setDangTai(true);
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&s=${tenPhim}`)
      .then((res) => {
        setDsPhim(res.data.Search || []);
        setDangTai(false);
      })
      .catch(() => setDangTai(false));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tìm kiếm phim</h2>
      <input
        type="text"
        placeholder="Nhập tên phim..."
        value={tenPhim}
        onChange={(e) => setTenPhim(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={timKiemPhim} style={{ padding: "8px 12px" }}>
        Tìm
      </button>

      {dangTai && <p>Đang tải dữ liệu...</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {dsPhim.map((p) => (
          <div
            key={p.imdbID}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              width: "200px",
              textAlign: "center",
              padding: "10px",
            }}
          >
            <img
              src={p.Poster !== "N/A" ? p.Poster : "https://via.placeholder.com/150"}
              alt={p.Title}
              width="150"
              height="220"
            />
            <h4>{p.Title}</h4>
            <p>{p.Year}</p>
            <Link to={`/bai3/${p.imdbID}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChiTietPhim() {
  const { id } = useParams<{ id: string }>();
  const [thongTin, setThongTin] = useState<any>(null);

  React.useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&i=${id}&plot=full`)
      .then((res) => {
        setThongTin(res.data);
      });
  }, [id]);

  if (!thongTin) return <p>Đang tải chi tiết phim...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{thongTin.Title}</h2>
      <img src={thongTin.Poster} alt={thongTin.Title} width="200" />
      <p><b>Năm:</b> {thongTin.Year}</p>
      <p><b>Thể loại:</b> {thongTin.Genre}</p>
      <p><b>Đạo diễn:</b> {thongTin.Director}</p>
      <p><b>Diễn viên:</b> {thongTin.Actors}</p>
      <p><b>Mô tả:</b> {thongTin.Plot}</p>
      <p><b>IMDB:</b> {thongTin.imdbRating}</p>
      <Link to="/bai3">⬅ Quay lại</Link>
    </div>
  );
}
