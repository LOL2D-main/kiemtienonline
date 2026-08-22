import { VNBank, AffiliateTaskItem, ServiceItem } from '../types';

export const VN_BANKS: VNBank[] = [
  { code: 'VCB', shortName: 'Vietcombank', name: 'Ngân hàng Ngoại Thương Việt Nam', bin: '970436', logo: 'https://api.vietqr.io/img/VCB.png' },
  { code: 'MB', shortName: 'MB Bank', name: 'Ngân hàng Quân Đội', bin: '970422', logo: 'https://api.vietqr.io/img/MB.png' },
  { code: 'TCB', shortName: 'Techcombank', name: 'Ngân hàng Kỹ Thương Việt Nam', bin: '970407', logo: 'https://api.vietqr.io/img/TCB.png' },
  { code: 'VPB', shortName: 'VPBank', name: 'Ngân hàng Việt Nam Thịnh Vượng', bin: '970432', logo: 'https://api.vietqr.io/img/VPB.png' },
  { code: 'ACB', shortName: 'ACB', name: 'Ngân hàng Á Châu', bin: '970416', logo: 'https://api.vietqr.io/img/ACB.png' },
  { code: 'BIDV', shortName: 'BIDV', name: 'Ngân hàng Đầu tư và Phát triển Việt Nam', bin: '970418', logo: 'https://api.vietqr.io/img/BIDV.png' },
  { code: 'VBA', shortName: 'Agribank', name: 'Ngân hàng Nông nghiệp & PTNT Việt Nam', bin: '970405', logo: 'https://api.vietqr.io/img/VBA.png' },
  { code: 'TPB', shortName: 'TPBank', name: 'Ngân hàng Tiên Phong', bin: '970423', logo: 'https://api.vietqr.io/img/TPB.png' },
  { code: 'STB', shortName: 'Sacombank', name: 'Ngân hàng Sài Gòn Thương Tín', bin: '970403', logo: 'https://api.vietqr.io/img/STB.png' },
  { code: 'VIB', shortName: 'VIB', name: 'Ngân hàng Quốc tế Việt Nam', bin: '970441', logo: 'https://api.vietqr.io/img/VIB.png' },
  { code: 'MOMO', shortName: 'Ví MoMo', name: 'Ví Điện Tử MoMo', bin: 'MOMO', logo: 'https://developers.momo.vn/v3/assets/images/square-8c08a00f55e40c431ecf1a81180d345f.png' },
  { code: 'ZALOPAY', shortName: 'Ví ZaloPay', name: 'Ví Điện Tử ZaloPay', bin: 'ZALOPAY', logo: 'https://cdn.haitrieu.com/wp-content/uploads/2022/10/Logo-ZaloPay-Square.png' }
];

export const INITIAL_AFFILIATE_TASKS: AffiliateTaskItem[] = [
  // 1. Tiếp thị ngân hàng
  {
    id: 'bank-task-1',
    title: 'Giới thiệu mở tài khoản số đẹp MB Bank Quân Đội',
    category: 'bank',
    platformName: 'MB Bank',
    reward: 10000,
    difficulty: 'Dễ',
    timeRequired: '3 phút',
    commissionType: 'Hoa hồng / 1 lượt mở app thành công',
    completed: false,
    instructions: [
      'Sao chép đường link tiếp thị MB Bank của bạn',
      'Khách hàng tải ứng dụng và hoàn tất xác thực eKYC',
      'Hoa hồng 10.000 VNĐ tự động duyệt và cộng vào ví'
    ]
  },
  {
    id: 'bank-task-2',
    title: 'Tiếp thị mở tài khoản ngân hàng số K-Bank Mobile',
    category: 'bank',
    platformName: 'K-Bank',
    reward: 110000,
    difficulty: 'Nhanh',
    timeRequired: '5 phút',
    commissionType: 'Hoa hồng / 1 tài khoản mới',
    completed: false,
    instructions: [
      'Gửi liên kết giới thiệu K-Bank cho bạn bè hoặc người dùng',
      'Đăng ký tài khoản và nhập mã giới thiệu của bạn',
      'Nhận ngay 110.000 VNĐ vào số dư khả dụng'
    ]
  },
  {
    id: 'bank-task-3',
    title: 'Tiếp thị đăng ký tài khoản Techcombank Mobile',
    category: 'bank',
    platformName: 'Techcombank',
    reward: 75000,
    difficulty: 'Dễ',
    timeRequired: '4 phút',
    commissionType: 'Hoa hồng / 1 lượt đăng ký eKYC',
    completed: false,
    instructions: [
      'Chia sẻ liên kết giới thiệu mở thẻ Techcombank',
      'Người dùng xác minh định danh gương mặt và CCCD',
      'Hệ thống tự động ghi nhận +75.000 VNĐ'
    ]
  },
  {
    id: 'bank-task-4',
    title: 'Giới thiệu mở tài khoản VPBank Cake / NEO',
    category: 'bank',
    platformName: 'VPBank',
    reward: 65000,
    difficulty: 'Dễ',
    timeRequired: '3 phút',
    commissionType: 'Hoa hồng / 1 lượt mở tài khoản',
    completed: false,
    instructions: [
      'Khách hàng đăng ký qua link liên kết của bạn',
      'Hoàn tất định danh trong vòng 3 phút',
      'Nhận hoa hồng 65.000 VNĐ tức thì'
    ]
  },

  // 2. Tiếp thị tài khoản AI
  {
    id: 'ai-task-1',
    title: 'Tiếp thị nâng cấp tài khoản ChatGPT Plus 1 Tháng',
    category: 'ai',
    platformName: 'ChatGPT OpenAI',
    reward: 60000,
    difficulty: 'Nhanh',
    timeRequired: '2 phút',
    commissionType: 'Hoa hồng / 1 đơn hàng thành công',
    completed: false,
    instructions: [
      'Lấy link tiếp thị gói ChatGPT Plus chính chủ',
      'Khách hàng thanh toán nâng cấp tài khoản',
      'Nhận ngay hoa hồng 60.000 VNĐ vào số dư'
    ]
  },
  {
    id: 'ai-task-2',
    title: 'Tiếp thị tài khoản Claude 3.5 Sonnet Pro',
    category: 'ai',
    platformName: 'Anthropic Claude',
    reward: 70000,
    difficulty: 'Nhanh',
    timeRequired: '2 phút',
    commissionType: 'Hoa hồng / 1 đơn hàng',
    completed: false,
    instructions: [
      'Chia sẻ đường link giới thiệu tài khoản Claude AI Pro',
      'Khách hàng hoàn tất thanh toán kích hoạt',
      'Cộng ngay 70.000 VNĐ vào ví rút tiền'
    ]
  },
  {
    id: 'ai-task-3',
    title: 'Tiếp thị tài khoản Canva Pro vĩnh viễn nhóm Edu/Team',
    category: 'ai',
    reward: 35000,
    platformName: 'Canva Pro',
    difficulty: 'Dễ',
    timeRequired: '1 phút',
    commissionType: 'Hoa hồng / 1 đơn hàng',
    completed: false,
    instructions: [
      'Gửi link mua Canva Pro cho học sinh, sinh viên, designer',
      'Khách hàng kích hoạt email sử dụng',
      'Nhận 35.000 VNĐ hoa hồng'
    ]
  },
  {
    id: 'ai-task-4',
    title: 'Tiếp thị tài khoản tạo ảnh Midjourney AI Pro',
    category: 'ai',
    reward: 85000,
    platformName: 'Midjourney AI',
    difficulty: 'Trung bình',
    timeRequired: '3 phút',
    commissionType: 'Hoa hồng / 1 lượt kích hoạt',
    completed: false,
    instructions: [
      'Chia sẻ gói Midjourney Pro tới các nhóm đồ hoạ, AI Art',
      'Khách hàng hoàn tất giao dịch',
      'Nhận ngay 85.000 VNĐ tiền thưởng'
    ]
  }
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-acc-1',
    title: 'ChatGPT Plus (Chính chủ)',
    description: 'Nâng cấp chính chủ email cá nhân của bạn.',
    category: 'accounts',
    price: 500000,
    features: ['GPT-4o', 'DALL-E 3', 'Bảo hành full thời gian'],
    popular: true,
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiarn2vJYH8FKLJ2GfX6D8u9RzUTw9eCqCxTlVtzpX3Q&s'
  },
  {
    id: 'srv-acc-2',
    title: 'ChatGPT Plus (Cấp tài khoản)',
    description: 'Cung cấp sẵn tài khoản ChatGPT Plus.',
    category: 'accounts',
    price: 300000,
    features: ['GPT-4o', 'DALL-E 3', 'Giao ngay tài khoản'],
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiarn2vJYH8FKLJ2GfX6D8u9RzUTw9eCqCxTlVtzpX3Q&s'
  },
  {
    id: 'srv-acc-3',
    title: 'ChatGPT Business',
    description: 'Giải pháp doanh nghiệp với hiệu suất cao hơn.',
    category: 'accounts',
    price: 470000,
    features: ['Dành cho Team', 'Bảo mật dữ liệu cao', 'Quyền quản trị'],
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiarn2vJYH8FKLJ2GfX6D8u9RzUTw9eCqCxTlVtzpX3Q&s'
  },
  {
    id: 'srv-acc-4',
    title: 'Gemini Pro',
    description: 'Gói nâng cấp 1 năm của Google Gemini.',
    category: 'accounts',
    price: 350000,
    features: ['Gemini Advanced', '12 tháng sử dụng', 'Tích hợp Google Workspace'],
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxU5Bm9qffmC5M0DTMjRwioRwxpWCcpRvOd4j3hNaajg&s'
  },
  {
    id: 'srv-acc-5',
    title: 'Claude Pro',
    description: 'Truy cập mô hình Claude 3.5 Sonnet cao cấp nhất.',
    category: 'accounts',
    price: 500000,
    features: ['Claude 3.5 Sonnet', 'Giới hạn dung lượng cao', 'Xử lý tài liệu lớn'],
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjDmT4uSJ1-etHzTxy2gzVag-QjAixjOob42G8W_NBSg&s=10'
  },
  {
    id: 'srv-acc-6',
    title: 'Super Grok (7 ngày)',
    description: 'Trải nghiệm AI Grok từ xAI trong 1 tuần.',
    category: 'accounts',
    price: 50000,
    features: ['Thời lượng: 7 ngày', 'Cập nhật tin tức X real-time'],
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR747mvA9gzB0BMiVfEI-99v_kJQckcB1_mAL0dlrrjkg&s=10'
  },
  {
    id: 'srv-acc-7',
    title: 'Super Grok (30 ngày)',
    description: 'Tài khoản Grok sử dụng liên tục 1 tháng.',
    category: 'accounts',
    price: 300000,
    features: ['Thời lượng: 1 tháng', 'Tính năng xAI mới nhất', 'Không giới hạn'],
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR747mvA9gzB0BMiVfEI-99v_kJQckcB1_mAL0dlrrjkg&s=10'
  }
];

export const LIVE_PAYOUTS_FEED = [
  { user: 'nguyenvana***', bank: 'Vietcombank', amount: 350000, time: 'Vừa xong' },
  { user: 'tranthib***', bank: 'MB Bank', amount: 500000, time: '1 phút trước' },
  { user: 'lehoang***', bank: 'Techcombank', amount: 1200000, time: '2 phút trước' },
  { user: 'phamduc***', bank: 'VPBank', amount: 250000, time: '3 phút trước' },
  { user: 'dangminh***', bank: 'MoMo', amount: 750000, time: '5 phút trước' }
];
