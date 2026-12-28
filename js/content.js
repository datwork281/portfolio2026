// Nội dung của trang. Muốn thêm, bớt hay đổi dự án thì chỉ cần sửa file này.
// Hướng dẫn từng bước nằm trong README.md.
window.SITE = {
  contact: {
    linkedin: 'https://www.linkedin.com/in/dat-luong-13501038b',
    email: '', // điền email thì trang mới hiện
  },

  // Thứ tự ở đây là thứ tự trên tường. Dự án có wide: true nằm riêng một hàng ngang.
  //   preview  đoạn 5 giây không tiếng, chạy trên tường
  //   videos   tối đa 4: { src: 'media/ten.mp4', poster: 'media/ten.webp' } hoặc { drive: 'mã file Drive' }
  //   images   { src: 'media/anh.webp', vi: 'mô tả', en: 'description' }
  //   sample   hình mẫu, dùng khi chưa có phim thật: hall, cut, light, ember, water, dawn
  projects: [
    {
      id: 'drpong-coolmate', sample: 'hall', sampleCount: 4,
      vi: { name: 'Dr.PONG x Coolmate', role: 'Dựng phim, chỉnh màu', when: 'Năm 2026', about: '' },
      en: { name: 'Dr.PONG x Coolmate', role: 'Offline edit, color grading', when: '2026', about: '' },
      preview: '', videos: [], images: [],
    },
    {
      id: 'du-an-2', sample: 'cut', sampleCount: 3,
      vi: { name: '[Tên dự án 2]', role: '[Vai trò của bạn]', when: '[Thời gian làm]', about: '[Một hai câu về dự án.]' },
      en: { name: '[Project 2]', role: '[Your role]', when: '[Dates]', about: '[One or two sentences about the project.]' },
      preview: '', videos: [], images: [],
    },
    {
      id: 'du-an-3', sample: 'light', sampleCount: 4,
      vi: { name: '[Tên dự án 3]', role: '[Vai trò của bạn]', when: '[Thời gian làm]', about: '[Một hai câu về dự án.]' },
      en: { name: '[Project 3]', role: '[Your role]', when: '[Dates]', about: '[One or two sentences about the project.]' },
      preview: '', videos: [], images: [],
    },
    {
      id: 'du-an-4', sample: 'ember', sampleCount: 2,
      vi: { name: '[Tên dự án 4]', role: '[Vai trò của bạn]', when: '[Thời gian làm]', about: '[Một hai câu về dự án.]' },
      en: { name: '[Project 4]', role: '[Your role]', when: '[Dates]', about: '[One or two sentences about the project.]' },
      preview: '', videos: [], images: [],
    },
    {
      id: 'hiwon', sample: 'water', sampleCount: 4,
      vi: { name: 'Phát trực tiếp cùng Hiwon', role: 'Dựng phim quảng bá, kỹ thuật trực tiếp, chụp hậu trường', when: 'Năm 2026', about: 'Buổi phát trực tiếp với chuyên gia trang điểm Hiwon.' },
      en: { name: 'Livestream with Hiwon', role: 'Promo editing, live tech support, behind-the-scenes photos', when: '2026', about: 'A livestream session with makeup artist Hiwon.' },
      preview: '', videos: [], images: [],
    },
    {
      id: 'billboard', wide: true, ratio: '32 / 9', sample: 'dawn', sampleCount: 3,
      vi: { name: 'Biển quảng cáo Dr.PONG', role: 'Đồ họa chuyển động, kỹ xảo', when: 'Mỗi tháng một chủ đề', about: 'Chuỗi phim cho màn hình quảng cáo dọc phố đi bộ Nguyễn Huệ, Thành phố Hồ Chí Minh.' },
      en: { name: 'Dr.PONG billboards', role: 'Motion graphics, VFX', when: 'A new theme every month', about: 'A series of billboard videos along Nguyen Hue Walking Street, Ho Chi Minh City.' },
      preview: '', videos: [], images: [],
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
      job1: 'Chuyên viên truyền thông tại Dr.PONG Việt Nam', job2: 'Người dựng phim theo hợp đồng tại Invita Head Spa',
      made: 'Thực hiện cùng Claude', colors: 'Màu sắc được lấy cảm hứng từ 2001: A Space Odyssey',
      projects: 'Dự án', contact: 'Liên hệ', prev: 'Dự án trước', next: 'Dự án sau', close: 'Đóng',
      seek: 'Tua phim', play: 'Phát phim', pause: 'Tạm dừng', watch: 'Xem đoạn phim {n}', count: '{n} đoạn phim', count1: '1 đoạn phim',
      sample: 'Ảnh tượng trưng', failed: 'Không tải được phim này.', drive: 'Mở trên Google Drive',
      work: 'Kinh nghiệm làm việc', now: '{a} đến nay', span: '{a} đến {b}', school: 'Học tại Học viện Công nghệ Bưu chính Viễn thông', thanks: 'Cảm ơn bạn đã xem.',
      bar: 'Lúc không dựng phim, tôi làm một thanh tác vụ mới cho Windows 11.', barAlt: 'Orangebar, thanh tác vụ cho Windows 11', github: 'Xem trên GitHub',
    },
    en: {
      title: 'Previously in 2026. Dat Luong', description: 'The projects Dat Luong worked on in 2026.',
      langLabel: 'Language', name: 'Dat Luong', photoAlt: 'Dat Luong holding a camera in front of a mirror',
      job1: 'Media Executive at Dr.PONG Vietnam', job2: 'Contract Video Editor at Invita Head Spa',
      made: 'Made with Claude', colors: 'Colors inspired by 2001: A Space Odyssey',
      projects: 'Projects', contact: 'Contact', prev: 'Previous project', next: 'Next project', close: 'Close',
      seek: 'Seek', play: 'Play video', pause: 'Pause video', watch: 'Watch video {n}', count: '{n} videos', count1: '1 video',
      sample: 'Sample image', failed: 'This video could not be loaded.', drive: 'Open in Google Drive',
      work: 'Work experience', now: '{a} to present', span: '{a} to {b}', school: 'Studied at the Posts and Telecommunications Institute of Technology', thanks: 'Thanks for watching.',
      bar: 'When I am not editing, I build a new taskbar for Windows 11.', barAlt: 'Orangebar, a taskbar for Windows 11', github: 'View on GitHub',
    },
  },
};
