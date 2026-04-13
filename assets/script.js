const images = ['img/img1.jpg', 'img/img2.jpg', 'img/img3.jpg', 'img/img4.jpg'];
let index = 0;

function cutCake() {
  // Tách các lớp bánh
  document.getElementById('layer1').classList.add('split-left');
  document.getElementById('layer2').classList.add('split-right');
  document.getElementById('layer3').classList.add('split-left');

  // Phóng to hộp ảnh
  const box = document.getElementById('photoBox');
  setTimeout(() => {
    box.style.opacity = '1';
    box.style.transform = 'translateX(-50%) scale(1)';

    // Bắt đầu chạy slideshow ảnh
    setTimeout(() => {
      setInterval(() => {
        index = (index + 1) % images.length;
        document.getElementById('photo').src = images[index];
      }, 300); // Đổi ảnh mỗi 300ms
    }, 1000);
  }, 1000);
}
