import React, { useEffect, useState } from "react";
import { layDiaChiGiaoHangCuaNguoiDung } from "../../api/DiaChiGiaoHang";
import { NavLink } from "react-router-dom";
import { layTatCaHinhThucGiaoHang } from "../../api/HinhThucGiaoHang";
import "./GiaoHang.css";
interface HinhThucGiaoHang {
  maHinhThucGiaoHang: number;
  moTa: string;
  tenHinhThucGiaoHang: string;
}
interface Props {
  maHinhThucGiaoHang: number | null;
  setMaHinhThucGiaoHang: any;
}
const XemHinhThucGiaoHang: React.FC<Props> = ({
  maHinhThucGiaoHang,
  setMaHinhThucGiaoHang,
}) => {
  const [danhSachHinhThucGiaoHang, setDanhSachHinhThucGiaoHang] = useState<
    HinhThucGiaoHang[]
  >([]);
  const [hientatCa, setHienTatCa] = useState(false);

  const phuongThucMacDinh: HinhThucGiaoHang[] = [
    {
      maHinhThucGiaoHang: -1,
      tenHinhThucGiaoHang: "Giao hàng nhanh",
      moTa: "Nhận trong 24h nội thành",
    },
    {
      maHinhThucGiaoHang: -2,
      tenHinhThucGiaoHang: "Giao hàng tiết kiệm",
      moTa: "2-5 ngày, phí thấp",
    },
    {
      maHinhThucGiaoHang: -3,
      tenHinhThucGiaoHang: "Giao hàng hỏa tốc",
      moTa: "Trong 2-4 giờ (nội thành)",
    },
  ];

  useEffect(() => {
    layTatCaHinhThucGiaoHang()
      .then((data) => {
        setDanhSachHinhThucGiaoHang(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const danhSachNguon =
    danhSachHinhThucGiaoHang.length > 0
      ? [...danhSachHinhThucGiaoHang, ...phuongThucMacDinh]
      : phuongThucMacDinh;

  const danhSachKhongTrung = danhSachNguon.filter(
    (item, index, self) =>
      index ===
      self.findIndex((x) => x.tenHinhThucGiaoHang === item.tenHinhThucGiaoHang),
  );

  const danhSachHienThi = hientatCa
    ? danhSachKhongTrung
    : danhSachKhongTrung.slice(0, 3);
  return (
    <div className="shipping-container">
      {danhSachHienThi.map((giaoHang) => (
        <div
          key={giaoHang.maHinhThucGiaoHang}
          className={`shipping-item ${
            maHinhThucGiaoHang === giaoHang.maHinhThucGiaoHang ? "active" : ""
          }`}
          onClick={() => setMaHinhThucGiaoHang(giaoHang.maHinhThucGiaoHang)}
        >
          <div className="shipping-header">
            <input
              type="checkbox"
              checked={maHinhThucGiaoHang === giaoHang.maHinhThucGiaoHang}
              readOnly
            />

            <div className="shipping-title">
              <span className="name">{giaoHang.tenHinhThucGiaoHang}</span>
              <span className="desc">{giaoHang.moTa}</span>
            </div>
          </div>

          {/* xổ xuống khi chọn */}
          {maHinhThucGiaoHang === giaoHang.maHinhThucGiaoHang && (
            <div className="shipping-detail">
              🚚 Giao hàng dự kiến trong 2-5 ngày <br />
              💰 Phí ship sẽ được tính ở bước thanh toán
            </div>
          )}
        </div>
      ))}

      {danhSachKhongTrung.length > 3 && (
        <button className="btn-toggle" onClick={() => setHienTatCa(!hientatCa)}>
          {hientatCa ? "Ẩn bớt ▲" : "Xem thêm ▼"}
        </button>
      )}
    </div>
  );
};
export default XemHinhThucGiaoHang;
