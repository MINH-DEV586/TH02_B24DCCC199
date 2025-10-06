import React, { useEffect, useState } from "react";
import axios from "axios";

interface TyGia {
  [key: string]: number;
}

export default function Bai2() {
  const [tienGoc, setTienGoc] = useState("USD");
  const [dsTyGia, setDsTyGia] = useState<TyGia>({});
  const [soTien, setSoTien] = useState(1);
  const [tienDich, setTienDich] = useState("VND");
  const [ketQua, setKetQua] = useState<number | null>(null);

  // gọi api khi thay đổi tiền gốc
  useEffect(() => {
    axios
      .get(`https://open.er-api.com/v6/latest/${tienGoc}`)
      .then((res) => {
        setDsTyGia(res.data.rates);
      })
      .catch((err) => console.log("Lỗi khi lấy tỷ giá:", err));
  }, [tienGoc]);

  const doiTien = () => {
    const tyGia = dsTyGia[tienDich];
    if (tyGia) setKetQua(soTien * tyGia);
    else setKetQua(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Ứng dụng Quy đổi tiền tệ</h2>
      <div>
        <label>Chọn tiền gốc: </label>
        <select value={tienGoc} onChange={(e) => setTienGoc(e.target.value)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="JPY">JPY</option>
          <option value="VND">VND</option>
        </select>
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Nhập số tiền: </label>
        <input
          type="number"
          value={soTien}
          onChange={(e) => setSoTien(parseFloat(e.target.value))}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Quy đổi sang: </label>
        <select value={tienDich} onChange={(e) => setTienDich(e.target.value)}>
          {Object.keys(dsTyGia).map((ma) => (
            <option key={ma} value={ma}>
              {ma}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={doiTien}
        style={{ marginTop: "15px", padding: "8px 12px", cursor: "pointer" }}
      >
        Quy đổi
      </button>

      {ketQua !== null && (
        <p style={{ marginTop: "15px" }}>
           Kết quả: {soTien} {tienGoc} ={" "}
          <b>
            {ketQua.toLocaleString()} {tienDich}
          </b>
        </p>
      )}
    </div>
  );
}
