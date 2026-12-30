# Previously in 2026

Trang lưu các dự án năm 2026 của Lương Tiến Đạt, có tiếng Việt và tiếng Anh.

**Xem trang:** https://datwork281.github.io/portfolio2026/

## Thêm hoặc đổi video

Mọi nội dung nằm trong `js/content.js`. Không cần cài gì.

1. Mỗi video cần hai file trong `media/`: `<id>-<số>.mp4` (phim) và `<id>-<số>.webp` (ảnh bìa). Tên không dấu, không khoảng trắng.
2. Mỗi dự án có thêm `<id>-p.mp4`: 5 giây đầu của video 1, nhỏ và không tiếng. Nó chạy trên thẻ, giữ thật nhẹ để hiện kịp khi lướt.
3. Thêm dòng vào `videos` của dự án trong `js/content.js`, ví dụ `{ src: 'media/invita-4.mp4', poster: 'media/invita-4.webp' },`. Nên tối đa 4 video, trang chịu được 6.

Phim ngang hay dọc đều được, trình xem tự nhận theo ảnh bìa và phim. Nhớ để ảnh bìa đúng tỉ lệ phim. Video đứng đầu dự án quyết định thẻ ngoài vòng: dự án có cả hai loại thì để phim dọc đứng đầu.

GitHub không nhận file trên 100 MB, cả trang nên dưới 1 GB.

```sh
# phim đầy đủ (phim ngang thì đổi 720 thành 1920)
ffmpeg -i goc.mp4 -vf scale=720:-2,format=yuv420p -c:v libx264 -preset slow -crf 23 -maxrate 2600k -bufsize 5200k -c:a aac -b:a 112k -movflags +faststart media/invita-4.mp4
# ảnh bìa, lấy ở giây thứ 3
ffmpeg -ss 3 -i media/invita-4.mp4 -frames:v 1 -vf scale=480:-2 -quality 70 media/invita-4.webp
# bản 5 giây cho thẻ
ffmpeg -t 5 -i media/invita-1.mp4 -an -vf scale=360:-2,fps=24 -c:v libx264 -profile:v main -preset veryslow -crf 31 -g 24 -movflags +faststart media/invita-p.mp4
```

## Các file

| File | Việc |
|---|---|
| `js/content.js` | Chữ, dự án (phần thông tin ở trang cuối cũng lấy từ đây) |
| `js/scroll.js` | Cách trang hoạt động |
| `js/years.js` | Số 2026 trong 27 kiểu chữ |
| `index.html` | Bố cục, màu và khung trang. CSS nằm ngay trong này để trang hiện nhanh |

## Phông chữ

[Saira](https://github.com/Omnibus-Type/Saira), giấy phép OFL (`fonts/OFL.txt`).
