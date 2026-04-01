import React, { useEffect, useState } from "react";
import { layTatCaHinhThucThanhToan } from "../../api/HinhThucThanhToanApi";
import "./ThanhToan.css";
interface HinhThucThanhToan {
  maHinhThucThanhToan: number;
  moTa: string;
  tenHinhThucThanhToan: string;
}

interface HinhThucThanhToanUI {
  maHienThi: number;
  tenHinhThucThanhToan: string;
  moTa: string;
  maApi: number | null;
}

interface Props {
  maHinhThucThanhToan: number | null;
  setMaHinhThucThanhToan: any;
}

const XemHinhThucThanhToan: React.FC<Props> = ({
  maHinhThucThanhToan,
  setMaHinhThucThanhToan,
}) => {
  const [danhSachHinhThucThanhToan, setDanhSachHinhThucThanhToan] = useState<
    HinhThucThanhToan[]
  >([]);
  const [hientatCa, setHienTatCa] = useState(false);
  const [maLuaChonUI, setMaLuaChonUI] = useState<number | null>(null);

  const phuongThucMacDinh = [
    {
      maHienThi: -1,
      tenHinhThucThanhToan: "Thanh toán tiền mặt (COD)",
      moTa: "Thanh toán khi nhận hàng",
      tuKhoa: ["cod", "tien mat", "tiền mặt"],
    },
    {
      maHienThi: -2,
      tenHinhThucThanhToan: "Thanh toán thẻ",
      moTa: "Thẻ ATM / Visa / MasterCard",
      tuKhoa: ["the", "thẻ", "card", "visa", "master"],
    },
    {
      maHienThi: -3,
      tenHinhThucThanhToan: "Chuyển khoản ngân hàng",
      moTa: "Internet Banking / Mobile Banking",
      tuKhoa: [
        "chuyen khoan",
        "chuyển khoản",
        "bank",
        "ngan hang",
        "ngân hàng",
      ],
    },
    {
      maHienThi: -4,
      tenHinhThucThanhToan: "Ví điện tử",
      moTa: "MoMo / ZaloPay / VNPay",
      tuKhoa: ["vi", "ví", "momo", "zalopay", "vnpay", "wallet"],
    },
  ];

  const timMaApiPhuHop = (tuKhoa: string[]): number | null => {
    const ketQua = danhSachHinhThucThanhToan.find((item) => {
      const ten = item.tenHinhThucThanhToan.toLowerCase();
      const moTa = item.moTa.toLowerCase();
      return tuKhoa.some((key) => ten.includes(key) || moTa.includes(key));
    });
    return ketQua ? ketQua.maHinhThucThanhToan : null;
  };

  const firstApiId =
    danhSachHinhThucThanhToan.length > 0
      ? danhSachHinhThucThanhToan[0].maHinhThucThanhToan
      : null;

  const danhSachTuApi: HinhThucThanhToanUI[] = danhSachHinhThucThanhToan.map(
    (item) => ({
      maHienThi: item.maHinhThucThanhToan,
      tenHinhThucThanhToan: item.tenHinhThucThanhToan,
      moTa: item.moTa,
      maApi: item.maHinhThucThanhToan,
    }),
  );

  const danhSachMacDinh: HinhThucThanhToanUI[] = phuongThucMacDinh.map(
    (item) => ({
      maHienThi: item.maHienThi,
      tenHinhThucThanhToan: item.tenHinhThucThanhToan,
      moTa: item.moTa,
      maApi: timMaApiPhuHop(item.tuKhoa) ?? firstApiId,
    }),
  );

  const danhSachKhongTrung = [...danhSachTuApi, ...danhSachMacDinh].filter(
    (item, index, self) =>
      index ===
      self.findIndex(
        (x) => x.tenHinhThucThanhToan === item.tenHinhThucThanhToan,
      ),
  );

  useEffect(() => {
    layTatCaHinhThucThanhToan()
      .then((data) => {
        setDanhSachHinhThucThanhToan(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const danhSachHienThi = hientatCa
    ? danhSachKhongTrung
    : danhSachKhongTrung.slice(0, 3);

  const chonHinhThucThanhToan = (thanhToan: HinhThucThanhToanUI) => {
    setMaLuaChonUI(thanhToan.maHienThi);
    setMaHinhThucThanhToan(thanhToan.maApi ?? thanhToan.maHienThi);
  };

  const laDangDuocChon = (thanhToan: HinhThucThanhToanUI): boolean => {
    if (maLuaChonUI !== null) {
      return maLuaChonUI === thanhToan.maHienThi;
    }
    if (thanhToan.maApi !== null) {
      return maHinhThucThanhToan === thanhToan.maApi;
    }
    return false;
  };

  return (
    <div className="payment-container">
      {danhSachHienThi.map((thanhToan) => (
        <div
          key={thanhToan.maHienThi}
          className={`payment-item ${
            laDangDuocChon(thanhToan) ? "active" : ""
          }`}
          onClick={() => chonHinhThucThanhToan(thanhToan)}
        >
          <div className="payment-header">
            <input type="radio" checked={laDangDuocChon(thanhToan)} readOnly />

            <div className="payment-title">
              <span className="name">{thanhToan.tenHinhThucThanhToan}</span>
              <span className="desc">{thanhToan.moTa}</span>
            </div>
          </div>

          {/* xổ xuống khi chọn */}
          {laDangDuocChon(thanhToan) && (
            <div className="payment-detail">
              💳 Thanh toán an toàn & bảo mật <br />
              🔒 Hỗ trợ nhiều phương thức tiện lợi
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
export default XemHinhThucThanhToan;
