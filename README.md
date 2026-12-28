# Previously in 2026

Trang lưu các dự án năm 2026 của Lương Tiến Đạt, có tiếng Việt và tiếng Anh.

**Xem trang:** https://datwork281.github.io/portfolio/

## Thay dự án mẫu bằng dự án thật

Mọi nội dung nằm trong `js/content.js`. Không cần cài gì.

1. Xuất phim bản web: H.264, 1080p, dưới 30 MB. GitHub không nhận file trên 100 MB, cả trang nên dưới 1 GB.
2. Bỏ file vào `media/`. Đặt tên không dấu, không khoảng trắng, ví dụ `official-1.mp4`.
3. Mở `js/content.js`, tìm dự án rồi điền:

```js
{
  id: 'official',            // dùng cho link: .../portfolio/#official
  vi: { name: '...', role: '...', when: '...', about: '...' },
  en: { name: '...', role: '...', when: '...', about: '...' },
  preview: 'media/official-5s.mp4', // đoạn 5 giây, không tiếng, 540x960, dưới 1 MB
  videos: [                         // tối đa 4
    { src: 'media/official-1.mp4', poster: 'media/official-1.webp' },
    { src: 'media/official-2.mp4', ratio: '16 / 9' }, // phim ngang trong dự án dọc
    { drive: 'MÃ_FILE_DRIVE' },     // phim nằm trên Drive, mở quyền "ai có link đều xem"
  ],
  images: [{ src: 'media/official-a.webp', vi: 'Mô tả ảnh', en: 'Image description' }],
},
```

Phim để trên Drive sẽ hiện trong khung của Drive, nên không có thanh tua, timecode và phím tắt của trang.

Dự án ngang thêm `wide: true` và `ratio: '32 / 9'` (hoặc tỉ lệ thật của màn hình).
Dòng nào để trống (vai trò, thời gian, mô tả) thì trang tự ẩn. Email điền ở `contact.email`.

### Nén phim bằng ffmpeg

```sh
# bản xem đầy đủ
ffmpeg -i goc.mp4 -vf scale=1080:-2 -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart media/official-1.mp4
# đoạn 5 giây cho tường, bắt đầu từ giây thứ 3
ffmpeg -ss 3 -t 5 -i goc.mp4 -vf scale=540:-2 -an -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart media/official-5s.mp4
```

## Phím tắt khi đang xem

`J` `K` `L` để lùi, dừng, chạy (bấm thêm để nhanh hơn). `←` `→` đổi dự án. `Esc` để đóng.

## Các file

| File | Việc |
|---|---|
| `js/content.js` | Chữ, dự án, công việc |
| `js/main.js` | Cách trang hoạt động |
| `js/room.js` | Tính ánh sáng cho căn phòng |
| `js/samples.js` | Hình mẫu |
| `js/years.js` | Số 2026 trong 31 kiểu chữ |
| `css/style.css` | Bố cục và màu |

## Phông chữ

[Saira](https://github.com/Omnibus-Type/Saira), giấy phép OFL (`fonts/OFL.txt`).
