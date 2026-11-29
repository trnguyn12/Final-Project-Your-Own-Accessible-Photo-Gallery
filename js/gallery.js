/* Hàm chạy tự động khi trang web tải xong (onload) */
function addTabFocus() {
  // 1. In thông báo ra Console để xác nhận sự kiện onload đã hoạt động
  console.log("Sự kiện onload đã kích hoạt! Đang thêm tabindex cho các ảnh...");

  // 2. Lấy danh sách tất cả các thẻ img trên trang
  let images = document.querySelectorAll("img");

  // 3. Dùng vòng lặp for duyệt qua từng bức ảnh và thêm tabindex="0"
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Đã thêm tabindex='0' cho ảnh số " + (i + 1) + ": " + images[i].alt);
  }
}

/* Hàm hiển thị ảnh lớn và mô tả alt khi di chuột vào hoặc focus bằng phím Tab */
function upDate(previewPic) {
  console.log("Đang xem ảnh:", previewPic.alt);

  let displayBox = document.getElementById("image");
  displayBox.innerHTML = previewPic.alt;
  displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Hàm trả khung hiển thị về trạng thái ban đầu khi rời chuột hoặc rời phím Tab */
function unDo() {
  let displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('')";
  displayBox.innerHTML = "Hover over an image below to display here.";
}