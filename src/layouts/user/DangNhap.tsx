import React, { ChangeEvent, useState } from "react";
import { useNavigate } from "react-router-dom";

const DangNhap: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [thongBao, setThongBao] = useState("");

  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const account = {
    username: username,
    password: password,
  };
  const navigate = useNavigate();
  const handleOnSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const respone = await fetch("http://localhost:8080/tai-khoan/dang-nhap", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(account),
      });

      if (!respone.ok) {
        const errorText = await respone.text();
        setThongBao(
          errorText ||
            "Đăng nhập thất bại, vui lòng kiểm tra tài khoản hoặc mật khẩu",
        );
        return;
      }

      setThongBao("Đăng nhập thành công");
      const data = await respone.json();
      const { accessToken, refreshToken } = data;

      // lưu token vào localStorage
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // điều hướng đến trang chính sau khi đăng nhập thành công
      navigate("/");
    } catch (error) {
      setThongBao(
        "Không kết nối được backend. Vui lòng kiểm tra server đang chạy ở cổng 8080.",
      );
    }
  };
  const handleCheckUsername = async () => {
    const respone = await fetch(
      "http://localhost:8080/tai-khoan/check-username",
      {
        method: "GET",
        body: JSON.stringify({
          username: username,
        }),
      },
    );
    if (respone.ok) {
      navigate("/account/passwork");
    }
  };
  return (
    <div className="container mt-5" style={{ width: "400px" }}>
      <form onSubmit={handleOnSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Username
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            onChange={(e) => setUsername(e.target.value)}
          />
          <div id="emailHelp" className="form-text"></div>
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            id="exampleCheck1"
          />
          <label className="form-check-label" htmlFor="exampleCheck1">
            Check me out
          </label>
        </div>
        <div>{thongBao}</div>
        <button type="submit" className="btn btn-primary">
          Đăng nhập
        </button>
      </form>
    </div>
  );
};
export default DangNhap;
