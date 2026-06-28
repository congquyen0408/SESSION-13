let mang = prompt('Nhập vào chuỗi số: ').split('');
let max = Number(mang[0]);
for (let i = 1; i < mang.length; i++) {
  if (max < Number(mang[i])) {
    max = Number(mang[i]);
  }
}
alert(`Giá trị lớn nhất = ${max}`);