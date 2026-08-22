export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  balance: number; // VNĐ
  totalWithdrawn: number;
  totalEarned: number;
  referralCode: string;
  phone?: string;
  role?: 'admin' | 'user';
  isLocked?: boolean;
  createdAt: number;
}

export interface GlobalWithdrawal {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  userPhone: string;
  amount: number;
  bankName: string;
  accountNumber: string;
  accountName: string;
  status: 'pending' | 'success' | 'failed';
  timestamp: number;
}

export interface GlobalTaskSubmission {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  userPhone: string;
  taskId: string;
  taskTitle: string;
  platformName: string;
  reward: number;
  submittedName: string;
  status: 'pending' | 'success' | 'missing_code';
  timestamp: number;
}

export interface BankAccount {
  id: string;
  bankCode: string;
  bankName: string;
  bankShortName: string;
  accountNumber: string;
  accountName: string;
  phoneNumber: string;
  branch?: string;
  isDefault: boolean;
  createdAt: number;
}

export interface VNBank {
  code: string;
  shortName: string;
  name: string;
  bin: string;
  logo: string;
}

export interface AffiliateTaskItem {
  id: string;
  title: string;
  category: 'bank' | 'ai'; // Tiếp thị ngân hàng | Tiếp thị tài khoản AI
  platformName: string;
  platformIconName?: string;
  reward: number; // VNĐ
  difficulty: 'Dễ' | 'Nhanh' | 'Trung bình';
  timeRequired: string;
  instructions: string[];
  completed: boolean;
  claimedAt?: number;
  commissionType: string; // e.g. "Hoa hồng mỗi lượt mở tài khoản"
}

export interface Transaction {
  id: string;
  type: 'task_reward' | 'withdraw' | 'deposit' | 'service_purchase';
  amount: number;
  status: 'completed' | 'pending' | 'rejected';
  description: string;
  timestamp: number;
  bankDetails?: {
    bankName: string;
    accountNumber: string;
    accountName: string;
  };
  txCode?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'accounts' | 'tools';
  price: number;
  features: string[];
  popular?: boolean;
  logo?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'reward';
  timestamp: number;
  read: boolean;
}
