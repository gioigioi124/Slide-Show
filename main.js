//cách 1
// lắng nghe sự kiện click trong thẻ panel
// const container = document.querySelector(".container"); // thẻ cha
// container.addEventListener("click", function (e) {
//   //lắng nghe sự kiện từ thẻ cha
//   if (e.target.classList.contains("panel")) {
//     // nếu click vào thẻ có chứa classList là panel
//     const active = document.querySelector(".active"); //remove class active
//     active.classList.remove("active");
//     e.target.classList.add("active"); //thêm class active vào thẻ panel đó
//   }
// });

//cách 2
// chọn tất cả các thẻ panel
const panels = document.querySelectorAll(".panel");
// duyệt qua từng phần tử của thẻ chứa class panel
panels.forEach((item) => {
  // lắng nghe sự kiện click trong các panel
  item.addEventListener("click", () => {
    // xóa bỏ class active tại các panel
    removeActive();
    // thêm class active vào panel được click
    item.classList.add("active");
  });
});
function removeActive() {
  // duyệt qua từng phần tử trong panel
  panels.forEach((item) => {
    //xóa class active
    item.classList.remove("active");
  });
}
