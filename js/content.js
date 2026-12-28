// Nội dung của trang. Muốn thêm, bớt hay đổi dự án thì chỉ cần sửa file này.
// Hướng dẫn từng bước nằm trong README.md.
window.SITE = {
  contact: {
    linkedin: 'https://www.linkedin.com/in/dat-luong-13501038b',
    email: '', // điền email thì trang mới hiện
  },

  // Thứ tự ở đây là thứ tự trên tường. Dự án có wide: true nằm riêng một hàng ngang.
  //   preview  đoạn 5 giây không tiếng, chạy trên tường
  //   poster   ảnh hiện khi phim chưa chạy
  //   videos   tối đa 4: { src: 'media/ten.mp4', poster: 'media/ten.webp' } hoặc { drive: 'mã file Drive' }
  //            phim ngang trong dự án dọc thì thêm ratio: '16 / 9'
  //   images   { src: 'media/anh.webp', vi: 'mô tả', en: 'description' }
  //   big      phần cuối của tên cần viết to, phần đứng trước tự thành dòng nhỏ
  //   role, when, about để trống thì trang tự ẩn dòng đó
  //   sample   hình thay thế khi không tải được phim: hall, cut, light, ember, water, dawn
  projects: [
    {
      id: 'official', sample: 'hall',
      vi: { name: 'Dr.PONG Official', big: 'Official', role: '', when: 'Năm 2026', about: '' },
      en: { name: 'Dr.PONG Official', big: 'Official', role: '', when: '2026', about: '' },
      preview: 'media/official-5s.mp4', poster: 'media/official.webp',
      videos: [{ src: 'media/official-1.mp4', poster: 'media/official.webp' }],
      images: [],
    },
    {
      id: 'vuong-binh', sample: 'cut',
      vi: { name: 'Dr.PONG & Beautilab x Vương Bình', big: 'Vương Bình', role: '', when: 'Năm 2026', about: '' },
      en: { name: 'Dr.PONG & Beautilab x Vương Bình', big: 'Vương Bình', role: '', when: '2026', about: '' },
      preview: 'media/vuong-binh-5s.mp4', poster: 'media/vuong-binh.webp',
      videos: [{ src: 'media/vuong-binh-1.mp4', poster: 'media/vuong-binh.webp' }],
      images: [],
    },
    {
      id: 'hiwon', sample: 'water',
      vi: { name: 'Dr.PONG & Beautilab x HIWON', big: 'HIWON', role: 'Dựng phim quảng bá, kỹ thuật trực tiếp, chụp hậu trường', when: 'Năm 2026', about: 'Buổi phát trực tiếp với chuyên gia trang điểm Hiwon.' },
      en: { name: 'Dr.PONG & Beautilab x HIWON', big: 'HIWON', role: 'Promo editing, live tech support, behind-the-scenes photos', when: '2026', about: 'A livestream session with makeup artist Hiwon.' },
      preview: 'media/hiwon-5s.mp4', poster: 'media/hiwon.webp',
      videos: [{ src: 'media/hiwon-1.mp4', poster: 'media/hiwon.webp' }],
      images: [],
    },
    {
      id: 'pop-up-store', sample: 'light',
      vi: { name: 'Pop-up Store', role: '', when: 'Năm 2026', about: 'Cửa hàng Dr.PONG tại Vincom Đồng Khởi.' },
      en: { name: 'Pop-up Store', role: '', when: '2026', about: 'The Dr.PONG store at Vincom Dong Khoi.' },
      preview: 'media/pop-up-store-5s.mp4', poster: 'media/pop-up-store.webp',
      videos: [{ src: 'media/pop-up-store-1.mp4', poster: 'media/pop-up-store.webp' }],
      images: [],
    },
    {
      id: 'invita', sample: 'ember',
      vi: { name: 'Invita Head Spa', role: '', when: 'Năm 2026', about: '' },
      en: { name: 'Invita Head Spa', role: '', when: '2026', about: '' },
      preview: 'media/invita-5s.mp4', poster: 'media/invita.webp',
      videos: [{ src: 'media/invita-1.mp4', poster: 'media/invita.webp' }],
      images: [],
    },
    {
      id: 'billboard', wide: true, ratio: '2818 / 1080', sample: 'dawn',
      vi: { name: 'Billboard', role: 'Đồ họa chuyển động, kỹ xảo', when: 'Mỗi tháng một chủ đề', about: 'Chuỗi phim cho màn hình quảng cáo dọc phố đi bộ Nguyễn Huệ, Thành phố Hồ Chí Minh.' },
      en: { name: 'Billboard', role: 'Motion graphics, VFX', when: 'A new theme every month', about: 'A series of billboard videos along Nguyen Hue Walking Street, Ho Chi Minh City.' },
      preview: 'media/billboard-5s.mp4', poster: 'media/billboard.webp',
      videos: [{ src: 'media/billboard-1.mp4', poster: 'media/billboard.webp' }],
      images: [],
    },
  ],

  // Dòng thời gian. Bỏ trống "to" nghĩa là đang làm.
  timeline: { from: 2023, to: 2026 },
  jobs: [
    { from: '2023-05', to: '2024-05', vi: ['Biên tập viên', 'Đài Truyền hình Thành phố Hồ Chí Minh (HTV)'], en: ['Editor', 'Ho Chi Minh City Television (HTV)'] },
    { from: '2024-06', to: '2024-08', vi: ['Biên tập viên đa phương tiện', 'Gihugroup'], en: ['Multimedia Editor', 'Gihugroup'] },
    { from: '2024-09', to: '2025-10', vi: ['Người dựng phim', 'HVNET Group'], en: ['Video Editor', 'HVNET Group'] },
    { from: '2025-12', to: '', vi: ['Người dựng phim theo hợp đồng', 'Invita Head Spa, Las Vegas'], en: ['Contract Video Editor', 'Invita Head Spa, Las Vegas'] },
    { from: '2026-01', to: '', vi: ['Chuyên viên truyền thông', 'Dr.PONG Việt Nam'], en: ['Media Executive', 'Dr.PONG Vietnam'] },
  ],

  text: {
    vi: {
      title: 'Previously in 2026. Lương Tiến Đạt', description: 'Những dự án Lương Tiến Đạt đã làm trong năm 2026.',
      langLabel: 'Ngôn ngữ', name: 'Lương Tiến Đạt', photoAlt: 'Lương Tiến Đạt cầm máy quay trước gương',
      job1: 'Chuyên viên truyền thông', at1: 'tại Dr.PONG Việt Nam', job2: 'Người dựng phim theo hợp đồng', at2: 'tại Invita Head Spa',
      made: 'Thực hiện cùng Claude', colors: 'Màu sắc được lấy cảm hứng từ 2001: A Space Odyssey',
      projects: 'Dự án', contact: 'Liên hệ', prev: 'Dự án trước', next: 'Dự án sau', close: 'Đóng',
      seek: 'Tua phim', play: 'Phát phim', pause: 'Tạm dừng', watch: 'Xem đoạn phim {n}', count: '{n} đoạn phim',
      sample: 'Ảnh tượng trưng', failed: 'Không tải được phim này.', drive: 'Mở trên Google Drive',
      work: 'Kinh nghiệm làm việc', now: '{a} đến nay', span: '{a} đến {b}', school: 'Học tại Học viện Công nghệ Bưu chính Viễn thông', thanks: 'Cảm ơn bạn đã xem.',
      bar: 'Lúc không dựng phim, tôi làm một thanh tác vụ mới cho Windows 11.', barAlt: 'Orangebar, thanh tác vụ cho Windows 11', github: 'Xem trên GitHub',
    },
    en: {
      title: 'Previously in 2026. Dat Luong', description: 'The projects Dat Luong worked on in 2026.',
      langLabel: 'Language', name: 'Dat Luong', photoAlt: 'Dat Luong holding a camera in front of a mirror',
      job1: 'Media Executive', at1: 'at Dr.PONG Vietnam', job2: 'Contract Video Editor', at2: 'at Invita Head Spa',
      made: 'Made with Claude', colors: 'Colors inspired by 2001: A Space Odyssey',
      projects: 'Projects', contact: 'Contact', prev: 'Previous project', next: 'Next project', close: 'Close',
      seek: 'Seek', play: 'Play video', pause: 'Pause video', watch: 'Watch video {n}', count: '{n} videos',
      sample: 'Sample image', failed: 'This video could not be loaded.', drive: 'Open in Google Drive',
      work: 'Work experience', now: '{a} to present', span: '{a} to {b}', school: 'Studied at the Posts and Telecommunications Institute of Technology', thanks: 'Thanks for watching.',
      bar: 'When I am not editing, I build a new taskbar for Windows 11.', barAlt: 'Orangebar, a taskbar for Windows 11', github: 'View on GitHub',
    },
  },
};
