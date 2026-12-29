// Nội dung của trang. Muốn thêm, bớt hay đổi dự án thì chỉ cần sửa file này.
// Hướng dẫn từng bước nằm trong README.md.
window.SITE = {
  contact: {
    linkedin: 'https://www.linkedin.com/in/dat-luong-13501038b',
    email: 'dat.work.fmb@gmail.com',
    phone: '+84386162458',
    phoneText: '(+84) 386 162 458',
  },

  // Thứ tự ở đây là thứ tự trong vòng thẻ. Mỗi dự án tối đa 4 video.
  //   preview  đoạn 5 giây đầu của video 1, nhỏ và không tiếng: chạy trên thẻ và trong Xem nhanh
  //   videos   phim đầy đủ có tiếng, chỉ tải khi người xem mở dự án
  //   big      tên ngắn ghi trên thẻ
  //   wide     dự án phim ngang
  //   about (dự án là gì), role (bạn làm gì): để trống thì trang tự ẩn dòng đó
  projects: [
    {
      id: 'official',
      vi: { name: 'Dr.PONG Official', big: 'Official', about: 'Kênh chính thức của thương hiệu Dr.PONG.', role: 'Quay phim, dựng video, nghiên cứu' },
      en: { name: 'Dr.PONG Official', big: 'Official', about: 'The official channel of the Dr.PONG brand.', role: 'Filming, video editing, research' },
      preview: 'media/official-p.mp4',
      videos: [
        { src: 'media/official-1.mp4', poster: 'media/official-1.webp' },
        { src: 'media/official-2.mp4', poster: 'media/official-2.webp' },
        { src: 'media/official-3.mp4', poster: 'media/official-3.webp' },
        { src: 'media/official-4.mp4', poster: 'media/official-4.webp' },
      ],
    },
    {
      id: 'vuong-binh',
      vi: { name: 'Dr.PONG & Beautilab x Vương Bình', big: 'Vương Bình', about: 'Buổi livestream cùng ca sĩ Vương Bình.', role: 'Quay và dựng video quảng bá, hỗ trợ đội livestream, chụp hậu trường' },
      en: { name: 'Dr.PONG & Beautilab x Vương Bình', big: 'Vương Bình', about: 'A livestream with singer Vương Bình.', role: 'Filming and editing promo videos, supporting the livestream team, behind-the-scenes photos' },
      preview: 'media/vuong-binh-p.mp4',
      videos: [
        { src: 'media/vuong-binh-1.mp4', poster: 'media/vuong-binh-1.webp' },
        { src: 'media/vuong-binh-2.mp4', poster: 'media/vuong-binh-2.webp' },
        { src: 'media/vuong-binh-3.mp4', poster: 'media/vuong-binh-3.webp' },
        { src: 'media/vuong-binh-4.mp4', poster: 'media/vuong-binh-4.webp' },
      ],
    },
    {
      id: 'hiwon',
      vi: { name: 'Dr.PONG & Beautilab x HIWON', big: 'HIWON', about: 'Buổi livestream cùng chuyên gia trang điểm Hiwon.', role: 'Quay và dựng video quảng bá, hỗ trợ đội livestream, chụp hậu trường' },
      en: { name: 'Dr.PONG & Beautilab x HIWON', big: 'HIWON', about: 'A livestream with makeup artist Hiwon.', role: 'Filming and editing promo videos, supporting the livestream team, behind-the-scenes photos' },
      preview: 'media/hiwon-p.mp4',
      videos: [
        { src: 'media/hiwon-1.mp4', poster: 'media/hiwon-1.webp' },
        { src: 'media/hiwon-2.mp4', poster: 'media/hiwon-2.webp' },
        { src: 'media/hiwon-3.mp4', poster: 'media/hiwon-3.webp' },
        { src: 'media/hiwon-4.mp4', poster: 'media/hiwon-4.webp' },
      ],
    },
    {
      id: 'pop-up-store',
      vi: { name: 'Pop-up Store', big: 'Pop-up Store', about: 'Quảng bá cửa hàng và cập nhật hình ảnh sự kiện theo thời gian thực cho Dr.PONG Thái Lan.', role: 'Quay và dựng video, chụp hình sự kiện' },
      en: { name: 'Pop-up Store', big: 'Pop-up Store', about: 'Store promotion, plus real-time event photo updates for Dr.PONG Thailand.', role: 'Filming, video editing, event photography' },
      preview: 'media/pop-up-store-p.mp4',
      videos: [
        { src: 'media/pop-up-store-1.mp4', poster: 'media/pop-up-store-1.webp' },
        { src: 'media/pop-up-store-2.mp4', poster: 'media/pop-up-store-2.webp' },
        { src: 'media/pop-up-store-3.mp4', poster: 'media/pop-up-store-3.webp' },
        { src: 'media/pop-up-store-4.mp4', poster: 'media/pop-up-store-4.webp' },
      ],
    },
    {
      id: 'invita',
      vi: { name: 'Invita Head Spa', big: 'Invita Head Spa', about: 'Hệ thống chuỗi spa trị liệu ở Mỹ.', role: 'Dựng video' },
      en: { name: 'Invita Head Spa', big: 'Invita Head Spa', about: 'A chain of therapeutic spas in the United States.', role: 'Video editing' },
      preview: 'media/invita-p.mp4',
      videos: [
        { src: 'media/invita-1.mp4', poster: 'media/invita-1.webp' },
        { src: 'media/invita-2.mp4', poster: 'media/invita-2.webp' },
        { src: 'media/invita-3.mp4', poster: 'media/invita-3.webp' },
      ],
    },
    {
      id: 'billboard', wide: true,
      vi: { name: 'Billboard', big: 'Billboard', about: 'Video cho màn hình billboard ở nhiều địa điểm, mỗi tháng một chủ đề.', role: 'Dựng animation từ storyboard có sẵn' },
      en: { name: 'Billboard', big: 'Billboard', about: 'Videos for billboards at several locations, with a new theme every month.', role: 'Animation from an existing storyboard' },
      preview: 'media/billboard-p.mp4',
      videos: [
        { src: 'media/billboard-1.mp4', crop: [10.6, 3.1, 8.7, 3.1], poster: 'media/billboard-1.webp' },
        { src: 'media/billboard-2.mp4', poster: 'media/billboard-2.webp' },
        { src: 'media/billboard-3.mp4', poster: 'media/billboard-3.webp' },
        { src: 'media/billboard-4.mp4', crop: [10.6, 3.1, 7.9, 3.1], poster: 'media/billboard-4.webp' },
      ],
    },
  ],

  // Dòng thời gian. Bỏ trống "to" nghĩa là đang làm.
  timeline: { from: 2023, to: 2027 }, // hai mép của trục thời gian
  // việc làm theo từng nơi: does là các "track" sáng lên trong khoảng thời gian đó
  skills: [
    { id: 'edit', vi: 'Dựng phim', en: 'Editing' },
    { id: 'shoot', vi: 'Quay phim', en: 'Shooting' },
    { id: 'photo', vi: 'Chụp ảnh', en: 'Photography' },
    { id: 'write', vi: 'Viết bài', en: 'Writing' },
    { id: 'design', vi: 'Thiết kế', en: 'Design' },
    { id: 'research', vi: 'Nghiên cứu', en: 'Research' },
    { id: 'direct', vi: 'Định hướng', en: 'Direction' },
  ],
  jobs: [
    { from: '2023-05', to: '2024-05', short: 'HTV', does: ['write', 'photo', 'shoot', 'edit'],
      note: { vi: 'Nội dung cho trang tin và kênh YouTube của đài.', en: 'Content for the station’s news site and YouTube channel.' },
      vi: ['Editor', 'Đài Truyền hình Thành phố Hồ Chí Minh (HTV)'], en: ['Editor', 'Ho Chi Minh City Television (HTV)'] },
    { from: '2024-06', to: '2024-08', short: 'Gihu', does: ['design', 'shoot', 'edit'],
      vi: ['Multimedia Editor', 'Gihugroup'], en: ['Multimedia Editor', 'Gihugroup'] },
    { from: '2024-09', to: '2025-10', short: 'HVNET', does: ['shoot', 'edit'],
      vi: ['Video Editor', 'HVNET Group'], en: ['Video Editor', 'HVNET Group'] },
    { from: '2025-12', to: '', short: 'Invita', row: 1, does: ['edit'],
      note: { vi: 'Chuỗi spa trị liệu tại Mỹ.', en: 'A chain of therapeutic spas in the US.' },
      vi: ['Contract Video Editor', 'Invita Head Spa, Las Vegas'], en: ['Contract Video Editor', 'Invita Head Spa, Las Vegas'] },
    { from: '2026-01', to: '', short: 'Dr.PONG', does: ['shoot', 'edit', 'photo', 'research', 'direct'],
      note: { vi: 'Quyết định cách quay, địa điểm, cách dựng và công cụ sử dụng.', en: 'Decides how and where to shoot, how to edit and which tools to use.' },
      vi: ['Media Executive', 'Dr.PONG Việt Nam'], en: ['Media Executive', 'Dr.PONG Vietnam'] },
  ],

  text: {
    vi: {
      title: 'Previously in 2026. Lương Tiến Đạt', description: 'Những dự án Lương Tiến Đạt đã làm trong năm 2026.',
      name: 'Lương Tiến Đạt', photoAlt: 'Lương Tiến Đạt cầm máy quay trước gương',
      job1: 'Media Executive', at1: 'Dr.PONG Vietnam', job2: 'Contract Video Editor', at2: 'Invita Head Spa',
      made: 'Thực hiện cùng Claude', colors: 'Màu sắc được lấy cảm hứng từ 2001: A Space Odyssey',
      recap: 'Xem nhanh', prev: 'Dự án trước', next: 'Dự án sau', close: 'Đóng',
      seek: 'Tua phim', play: 'Phát phim', pause: 'Tạm dừng', watch: 'Xem đoạn phim {n}', count: '{n} video',
      role: 'Vai trò', tap: 'chạm thẻ để xem',
      work: 'Kinh nghiệm', thanks: 'Cảm ơn bạn đã xem',
      bar: 'Thanh tác vụ cho Windows 11, tôi tự làm.', barAlt: 'Obar, thanh tác vụ cho Windows 11',
    },
    en: {
      title: 'Previously in 2026. Dat Luong', description: 'The projects Dat Luong worked on in 2026.',
      name: 'Dat Luong', photoAlt: 'Dat Luong holding a camera in front of a mirror',
      job1: 'Media Executive', at1: 'Dr.PONG Vietnam', job2: 'Contract Video Editor', at2: 'Invita Head Spa',
      made: 'Made with Claude', colors: 'Colors inspired by 2001: A Space Odyssey',
      recap: 'Quick look', prev: 'Previous project', next: 'Next project', close: 'Close',
      seek: 'Seek', play: 'Play video', pause: 'Pause video', watch: 'Watch video {n}', count: '{n} videos',
      role: 'Role', tap: 'tap the card to watch',
      work: 'Experience', thanks: 'Thanks for watching',
      bar: 'A taskbar for Windows 11, made by me.', barAlt: 'Obar, a taskbar for Windows 11',
    },
  },
};
