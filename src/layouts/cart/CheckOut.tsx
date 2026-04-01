import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MotHinhAnhCuaSach from "../product/components/MotHinhAnhCuaSach";
import dinhDangSo from "../utils/DinhDangSo";
import XemDiaChiGiaoHang from "./XemDiaChiGiaoHang";
import XemHinhThucThanhToan from "./XemHinhThucThanhToan";
import XemHinhThucGiaoHang from "./XemHinhThucGiaoHang";
import "./ChiTietSanPham.css";
import VoucherUser, { MaGiamGiaCuaUserResponeDTO } from "./MaGiamGia";

const CheckOut: React.FC = () => {
  const { state } = useLocation();
  const { sach, soLuong } = state || {};

  const [maDiaChi, setMaDiaChi] = useState<number | null>(null);
  const [maHinhThucThanhToan, setMaHinhThucThanhToan] = useState<number | null>(
    null,
  );
  const [maHinhThucGiaoHang, setMaHinhThucGiaoHang] = useState<number | null>(
    null,
  );

  const [voucher, setVoucher] = useState<MaGiamGiaCuaUserResponeDTO | null>(
    null,
  );

  const navigate = useNavigate();

  if (!sach || typeof soLuong !== "number") {
    return (
      <div className="checkout-container">
        <div className="checkout-card">
          <h4 className="mb-2">Không tìm thấy dữ liệu checkout</h4>
          <p className="text-muted mb-0">
            Vui lòng quay lại trang sản phẩm và chọn Mua ngay.
          </p>
        </div>
      </div>
    );
  }

  // ================== TÍNH TIỀN ==================
  const tongTien = soLuong * sach.giaBan;

  let tienGiam = 0;

  if (voucher && tongTien >= voucher.donGiaTu) {
    if (voucher.loaiMaGiamGia === "PERCENT") {
      tienGiam = Math.min(
        tongTien * 0.1, // ví dụ 10%
        voucher.giamToiDa,
      );
    } else {
      tienGiam = voucher.giamToiDa;
    }
  }

  const tongSauGiam = tongTien - tienGiam;

  // ================== ORDER ==================
  const handleDatHang = async () => {
    if (!maDiaChi) {
      alert("Vui lòng chọn địa chỉ giao hàng");
      return;
    }
    if (!maHinhThucThanhToan || maHinhThucThanhToan <= 0) {
      alert("Vui lòng chọn thanh toán");
      return;
    }

    const accessToken = localStorage.getItem("accessToken");

    await fetch("http://localhost:8080/order/place-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        items: [
          {
            maSach: sach.maSach,
            soLuong: soLuong,
          },
        ],
        maGiam: voucher?.maGiam ?? null,
        maDiaChiGiaoHang: maDiaChi,
        maHinhThucThanhToan:
          maHinhThucThanhToan && maHinhThucThanhToan > 0
            ? maHinhThucThanhToan
            : null,
        maHinhThucGiaoHang:
          maHinhThucGiaoHang && maHinhThucGiaoHang > 0
            ? maHinhThucGiaoHang
            : null,
      }),
    });

    alert("Đặt hàng thành công");
    navigate("/don-hang");
  };

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <div className="checkout-layout">
          <div className="checkout-left-column">
            <div className="product-preview-card">
              <h6 className="section-title">Sản phẩm</h6>
              <MotHinhAnhCuaSach maSach={sach.maSach} />
            </div>

            <div className="summary-voucher-block">
              <div className="order-summary-card">
                <h5 className="order-book-name">{sach.tenSach}</h5>

                <div className="summary-row">
                  <span>Giá:</span>
                  <strong>{dinhDangSo(sach.giaBan)} đ</strong>
                </div>

                <div className="summary-row">
                  <span>Số lượng:</span>
                  <strong>x{soLuong}</strong>
                </div>

                <div className="summary-row">
                  <span>Tổng gốc:</span>
                  <strong>{dinhDangSo(tongTien)} đ</strong>
                </div>

                {voucher && (
                  <div className="summary-row discount-row">
                    <span>Giảm giá:</span>
                    <strong>-{dinhDangSo(tienGiam)} đ</strong>
                  </div>
                )}

                <div className="summary-row total-row">
                  <span>Thanh toán:</span>
                  <strong>{dinhDangSo(tongSauGiam)} đ</strong>
                </div>
              </div>

              <h6 className="section-title">Mã giảm giá</h6>
              <VoucherUser setVoucher={setVoucher} />
            </div>

            <div className="delivery-payment-row">
              <div className="delivery-payment-col delivery-col-left">
                <h6 className="section-title">Hình thức giao hàng</h6>
                <XemHinhThucGiaoHang
                  maHinhThucGiaoHang={maHinhThucGiaoHang}
                  setMaHinhThucGiaoHang={setMaHinhThucGiaoHang}
                />
              </div>

              <div className="delivery-payment-col payment-col-right">
                <h6 className="section-title">Hình thức thanh toán</h6>
                <XemHinhThucThanhToan
                  maHinhThucThanhToan={maHinhThucThanhToan}
                  setMaHinhThucThanhToan={setMaHinhThucThanhToan}
                />
              </div>
            </div>
          </div>

          <div className="checkout-right-column">
            <div className="address-panel">
              <h6 className="section-title">Địa chỉ giao hàng</h6>
              <div className="address-mini">
                <XemDiaChiGiaoHang
                  maDiaChiDuocChon={maDiaChi}
                  setMaDiaChi={setMaDiaChi}
                />
              </div>
            </div>

            <button className="btn-order" onClick={handleDatHang}>
              Đặt hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
