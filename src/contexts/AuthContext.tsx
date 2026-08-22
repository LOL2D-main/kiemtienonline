import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  auth, 
  googleProvider, 
  facebookProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser 
} from '../lib/firebase';
import { 
  UserProfile, 
  BankAccount, 
  Transaction, 
  AffiliateTaskItem, 
  NotificationItem,
  GlobalWithdrawal,
  GlobalTaskSubmission
} from '../types';
import { INITIAL_AFFILIATE_TASKS, VN_BANKS } from '../data/mockData';
import confetti from 'canvas-confetti';

interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  bankAccounts: BankAccount[];
  transactions: Transaction[];
  tasks: AffiliateTaskItem[];
  notifications: NotificationItem[];
  globalWithdrawals: GlobalWithdrawal[];
  globalTasks: GlobalTaskSubmission[];
  globalUsers: UserProfile[];
  
  loginWithGoogle: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  registerWithEmail: (email: string, pass: string, name?: string, phone?: string) => Promise<void>;
  logout: () => Promise<void>;
  linkBankAccount: (data: Omit<BankAccount, 'id' | 'createdAt' | 'isDefault'>) => BankAccount;
  removeBankAccount: (id: string) => void;
  
  withdrawMoney: (amount: number, bankId: string, pin?: string) => Promise<{ success: boolean; message: string }>;
  depositMoney: (amount: number, method: string) => Promise<{ success: boolean; txCode: string }>;
  completeTask: (taskId: string, submittedPhone: string) => void; // Submits for review
  buyService: (serviceId: string, price: number, name: string) => { success: boolean; message: string };
  updateProfile: (data: Partial<UserProfile>) => void;
  markNotificationAsRead: (id: string) => void;

  adminUpdateWithdrawal: (id: string, status: 'success' | 'failed') => void;
  adminUpdateTask: (id: string, status: 'success' | 'missing_code') => void;
  adminUpdateUser: (uid: string, action: 'lock' | 'unlock' | 'delete') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DB_KEY = 'nexus_mmo_global_db_v3';

interface GlobalDB {
  users: Record<string, {
    profile: UserProfile;
    bankAccounts: BankAccount[];
    transactions: Transaction[];
    tasks: AffiliateTaskItem[];
    notifications: NotificationItem[];
  }>;
  globalWithdrawals: GlobalWithdrawal[];
  globalTasks: GlobalTaskSubmission[];
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [db, setDb] = useState<GlobalDB>({ users: {}, globalWithdrawals: [], globalTasks: [] });
  
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Derived state for current user
  const currentUserData = user ? db.users[user.uid] : null;
  const bankAccounts = currentUserData?.bankAccounts || [];
  const transactions = currentUserData?.transactions || [];
  const tasks = currentUserData?.tasks || INITIAL_AFFILIATE_TASKS;
  const notifications = currentUserData?.notifications || [];

  // Load DB on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DB_KEY);
      if (saved) {
        setDb(JSON.parse(saved));
      }
    } catch (e) { console.error(e); }
  }, []);

  // Save DB on change
  useEffect(() => {
    if (Object.keys(db.users).length > 0 || db.globalWithdrawals.length > 0 || db.globalTasks.length > 0) {
      localStorage.setItem(DB_KEY, JSON.stringify(db));
    }
  }, [db]);

  // Utility to update current user's specific state
  const updateUserData = (uid: string, updater: (data: any) => any) => {
    setDb(prev => {
      const existing = prev.users[uid] || {
        profile: null as any,
        bankAccounts: [],
        transactions: [],
        tasks: INITIAL_AFFILIATE_TASKS,
        notifications: []
      };
      return {
        ...prev,
        users: {
          ...prev.users,
          [uid]: updater(existing)
        }
      };
    });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentFbUser) => {
      setFirebaseUser(currentFbUser);
      if (currentFbUser) {
        const uid = currentFbUser.uid;
        const isAdmin = currentFbUser.email === 'admin@gmail.com';
        
        setDb(prev => {
          const existingUser = prev.users[uid]?.profile;
          const profile: UserProfile = existingUser ? {
            ...existingUser,
            email: currentFbUser.email,
            displayName: currentFbUser.displayName || existingUser.displayName,
            photoURL: currentFbUser.photoURL || existingUser.photoURL,
            role: isAdmin ? 'admin' : (existingUser.role || 'user')
          } : {
            uid,
            email: currentFbUser.email,
            displayName: currentFbUser.displayName || currentFbUser.email?.split('@')[0] || 'Thành viên MMO',
            photoURL: currentFbUser.photoURL || null,
            balance: 0,
            totalWithdrawn: 0,
            totalEarned: 0,
            referralCode: 'NX' + Math.floor(100000 + Math.random() * 900000),
            createdAt: Date.now(),
            role: isAdmin ? 'admin' : 'user'
          };
          
          setUser(profile);

          return {
            ...prev,
            users: {
              ...prev.users,
              [uid]: {
                profile,
                bankAccounts: prev.users[uid]?.bankAccounts || [],
                transactions: prev.users[uid]?.transactions || [],
                tasks: prev.users[uid]?.tasks || INITIAL_AFFILIATE_TASKS,
                notifications: prev.users[uid]?.notifications || [
                  {
                    id: 'notif-1',
                    title: 'Chào mừng bạn đến với hệ thống',
                    message: 'Bắt đầu lấy link tiếp thị ngân hàng và tài khoản AI để nhận hoa hồng ngay.',
                    type: 'reward',
                    timestamp: Date.now(),
                    read: false
                  }
                ]
              }
            }
          };
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const triggerConfetti = () => {
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch (e) {
      // ignore
    }
  };

  const loginWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const loginWithFacebook = async () => {
    await signInWithPopup(auth, facebookProvider);
  };

  const loginWithEmail = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const registerWithEmail = async (email: string, pass: string, name?: string, phone?: string) => {
    const res = await createUserWithEmailAndPassword(auth, email, pass);
    const fbUser = res.user;
    const uid = fbUser.uid;
    const isAdmin = email === 'admin@gmail.com';
    
    const profile: UserProfile = {
      uid,
      email,
      displayName: name || email.split('@')[0],
      photoURL: null,
      balance: 0,
      totalWithdrawn: 0,
      totalEarned: 0,
      referralCode: 'NX' + Math.floor(100000 + Math.random() * 900000),
      createdAt: Date.now(),
      role: isAdmin ? 'admin' : 'user',
      phone
    };

    setDb(prev => ({
      ...prev,
      users: {
        ...prev.users,
        [uid]: {
          profile,
          bankAccounts: [],
          transactions: [],
          tasks: INITIAL_AFFILIATE_TASKS,
          notifications: [
            {
              id: 'notif-1',
              title: 'Chào mừng bạn đến với hệ thống',
              message: 'Bắt đầu lấy link tiếp thị ngân hàng và tài khoản AI để nhận hoa hồng ngay.',
              type: 'reward',
              timestamp: Date.now(),
              read: false
            }
          ]
        }
      }
    }));
    setUser(profile);
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      // ignore
    }
    setUser(null);
    setFirebaseUser(null);
  };

  const linkBankAccount = (data: Omit<BankAccount, 'id' | 'createdAt' | 'isDefault'>): BankAccount => {
    if (!user) throw new Error('Chưa đăng nhập');
    const matchedBank = VN_BANKS.find(b => b.code === data.bankCode || b.shortName === data.bankName);
    const newBank: BankAccount = {
      ...data,
      id: 'bank-' + Date.now(),
      bankShortName: matchedBank?.shortName || data.bankName,
      isDefault: bankAccounts.length === 0,
      createdAt: Date.now()
    };
    
    updateUserData(user.uid, d => ({
      ...d,
      bankAccounts: [...d.bankAccounts, newBank],
      notifications: [
        {
          id: 'notif-' + Date.now(),
          title: 'Liên kết ngân hàng thành công',
          message: `Đã thêm tài khoản ${newBank.bankShortName} (${newBank.accountNumber}) của chủ thẻ ${newBank.accountName}.`,
          type: 'success',
          timestamp: Date.now(),
          read: false
        },
        ...d.notifications
      ]
    }));

    return newBank;
  };

  const removeBankAccount = (id: string) => {
    if (!user) return;
    updateUserData(user.uid, d => ({
      ...d,
      bankAccounts: d.bankAccounts.filter((b: BankAccount) => b.id !== id)
    }));
  };

  const withdrawMoney = async (amount: number, bankId: string, _pin?: string): Promise<{ success: boolean; message: string }> => {
    if (!user) return { success: false, message: 'Chưa đăng nhập' };
    if (amount < 50000) return { success: false, message: 'Số tiền rút tối thiểu là 50.000 VNĐ' };
    if (user.balance < amount) return { success: false, message: 'Số dư khả dụng không đủ để thực hiện' };

    const bank = bankAccounts.find(b => b.id === bankId);
    if (!bank) return { success: false, message: 'Vui lòng liên kết tài khoản ngân hàng thụ hưởng trước khi rút tiền' };

    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type: 'withdraw',
      amount: amount,
      status: 'pending',
      description: `Rút tiền về ${bank.bankShortName} - STK: ${bank.accountNumber}`,
      timestamp: Date.now(),
      txCode: 'WD' + Math.floor(10000000 + Math.random() * 90000000),
      bankDetails: {
        bankName: bank.bankShortName,
        accountNumber: bank.accountNumber,
        accountName: bank.accountName
      }
    };
    
    const updatedProfile = {
      ...user,
      balance: user.balance - amount
    };
    setUser(updatedProfile);

    updateUserData(user.uid, d => ({
      ...d,
      profile: updatedProfile,
      transactions: [newTx, ...d.transactions],
      notifications: [
        {
          id: 'notif-' + Date.now(),
          title: 'Lệnh rút tiền đã tạo',
          message: `Lệnh rút ${amount.toLocaleString('vi-VN')} VNĐ đang chờ duyệt.`,
          type: 'info',
          timestamp: Date.now(),
          read: false
        },
        ...d.notifications
      ]
    }));

    // Create global withdrawal request
    const gw: GlobalWithdrawal = {
      id: newTx.id,
      userId: user.uid,
      userEmail: user.email || '',
      userName: user.displayName || '',
      userPhone: user.phone || '',
      amount,
      bankName: bank.bankShortName,
      accountNumber: bank.accountNumber,
      accountName: bank.accountName,
      status: 'pending',
      timestamp: Date.now()
    };
    
    setDb(prev => ({ ...prev, globalWithdrawals: [gw, ...prev.globalWithdrawals] }));

    return { success: true, message: `Lệnh rút ${amount.toLocaleString('vi-VN')} VNĐ đã được gửi và đang chờ Admin duyệt!` };
  };

  const depositMoney = async (amount: number, method: string): Promise<{ success: boolean; txCode: string }> => {
    if (!user) return { success: false, txCode: '' };
    const txCode = 'DP' + Math.floor(10000000 + Math.random() * 90000000);

    const updatedProfile = { ...user, balance: user.balance + amount };
    setUser(updatedProfile);

    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type: 'deposit',
      amount: amount,
      status: 'completed',
      description: `Nạp tiền qua ${method}`,
      timestamp: Date.now(),
      txCode: txCode
    };

    updateUserData(user.uid, d => ({
      ...d,
      profile: updatedProfile,
      transactions: [newTx, ...d.transactions],
      notifications: [
        {
          id: 'notif-' + Date.now(),
          title: 'Nạp tiền thành công',
          message: `Tài khoản đã được cộng +${amount.toLocaleString('vi-VN')} VNĐ qua ${method}.`,
          type: 'success',
          timestamp: Date.now(),
          read: false
        },
        ...d.notifications
      ]
    }));

    triggerConfetti();
    return { success: true, txCode };
  };

  const completeTask = (taskId: string, submittedName: string) => {
    if (!user) return;

    const task = INITIAL_AFFILIATE_TASKS.find(t => t.id === taskId);
    if (!task) return;

    const submissionId = `ts_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    
    setDb(prev => ({
      ...prev,
      globalTasks: [
        {
          id: submissionId,
          userId: user.uid,
          userEmail: user.email || 'N/A',
          userName: user.displayName || 'N/A',
          userPhone: user.phone || 'N/A',
          taskId: task.id,
          taskTitle: task.title,
          platformName: task.platformName,
          reward: task.reward,
          submittedName,
          status: 'pending',
          timestamp: Date.now()
        },
        ...prev.globalTasks
      ]
    }));

    const newTx: Transaction = {
      id: submissionId,
      type: 'task_reward',
      amount: task.reward,
      status: 'pending',
      description: `Chờ duyệt nhiệm vụ: ${task.title}`,
      timestamp: Date.now()
    };
    
    updateUserData(user.uid, d => ({
      ...d,
      transactions: [newTx, ...d.transactions],
      notifications: [
        {
          id: 'notif-' + Date.now(),
          title: 'Nhiệm vụ đang chờ duyệt',
          message: `Bạn đã báo cáo hoàn thành nhiệm vụ ${task.title}. Vui lòng đợi Admin kiểm duyệt.`,
          type: 'info',
          timestamp: Date.now(),
          read: false
        },
        ...d.notifications
      ]
    }));
  };

  const buyService = (serviceId: string, price: number, name: string): { success: boolean; message: string } => {
    if (!user) return { success: false, message: 'Chưa đăng nhập' };
    if (user.balance < price) return { success: false, message: 'Số dư không đủ. Vui lòng nạp thêm tiền để mua.' };

    const updatedProfile = { ...user, balance: user.balance - price };
    setUser(updatedProfile);

    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type: 'service_purchase',
      amount: -price,
      status: 'completed',
      description: `Thanh toán mua ${name}`,
      timestamp: Date.now()
    };

    updateUserData(user.uid, d => ({
      ...d,
      profile: updatedProfile,
      transactions: [newTx, ...d.transactions]
    }));

    triggerConfetti();
    return { success: true, message: `Thanh toán thành công ${name}!` };
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    updateUserData(user.uid, d => ({ ...d, profile: updated }));
  };

  const markNotificationAsRead = (id: string) => {
    if (!user) return;
    updateUserData(user.uid, d => ({
      ...d,
      notifications: d.notifications.map((n: NotificationItem) => n.id === id ? { ...n, read: true } : n)
    }));
  };

  // ADMIN ACTIONS
  const adminUpdateWithdrawal = (id: string, status: 'success' | 'failed') => {
    setDb(prev => {
      const gw = prev.globalWithdrawals.find(w => w.id === id);
      if (!gw || gw.status !== 'pending') return prev;
      
      const uid = gw.userId;
      const newGlobal = prev.globalWithdrawals.map(w => w.id === id ? { ...w, status } : w);
      
      const userState = prev.users[uid];
      if (!userState) return { ...prev, globalWithdrawals: newGlobal };

      const newTxs = userState.transactions.map(t => 
        t.id === id ? { ...t, status: status === 'success' ? 'completed' : 'rejected' } : t
      );
      
      let newProfile = { ...userState.profile };
      if (status === 'success') {
        newProfile.totalWithdrawn += gw.amount;
      } else if (status === 'failed') {
        // Refund
        newProfile.balance += gw.amount;
      }

      return {
        ...prev,
        globalWithdrawals: newGlobal,
        users: {
          ...prev.users,
          [uid]: {
            ...userState,
            profile: newProfile,
            transactions: newTxs as Transaction[]
          }
        }
      };
    });
  };

  const adminUpdateTask = (id: string, status: 'success' | 'missing_code') => {
    setDb(prev => {
      const gt = prev.globalTasks.find(t => t.id === id);
      if (!gt || gt.status === status) return prev;

      const uid = gt.userId;
      const oldStatus = gt.status;
      const newGlobal = prev.globalTasks.map(t => t.id === id ? { ...t, status } : t);
      
      const userState = prev.users[uid];
      if (!userState) return { ...prev, globalTasks: newGlobal };

      const newTxs = userState.transactions.map(t => {
        if (t.id === id) {
          let newDesc = t.description;
          if (status === 'success') {
            newDesc = t.description.replace('Chờ duyệt nhiệm vụ:', 'Hoa hồng:').replace('Từ chối:', 'Hoa hồng:');
          } else {
            newDesc = t.description.replace('Chờ duyệt nhiệm vụ:', 'Từ chối:').replace('Hoa hồng:', 'Từ chối:');
          }
          return { 
            ...t, 
            status: status === 'success' ? 'completed' : 'rejected',
            description: newDesc
          };
        }
        return t;
      });

      let newTasks = userState.tasks;
      let newProfile = { ...userState.profile };

      if (status === 'success' && oldStatus !== 'success') {
        newProfile.balance += gt.reward;
        newProfile.totalEarned += gt.reward;
        newTasks = newTasks.map(t => t.id === gt.taskId ? { ...t, completed: true, claimedAt: Date.now() } : t);
      } else if (status === 'missing_code' && oldStatus === 'success') {
        newProfile.balance -= gt.reward;
        newProfile.totalEarned -= gt.reward;
        newTasks = newTasks.map(t => t.id === gt.taskId ? { ...t, completed: false } : t);
      }

      return {
        ...prev,
        globalTasks: newGlobal,
        users: {
          ...prev.users,
          [uid]: {
            ...userState,
            profile: newProfile,
            transactions: newTxs as Transaction[],
            tasks: newTasks
          }
        }
      };
    });
  };

  const adminUpdateUser = (uid: string, action: 'lock' | 'unlock' | 'delete') => {
    setDb(prev => {
      if (action === 'delete') {
        const newUsers = { ...prev.users };
        delete newUsers[uid];
        return { ...prev, users: newUsers };
      }

      const userState = prev.users[uid];
      if (!userState) return prev;

      return {
        ...prev,
        users: {
          ...prev.users,
          [uid]: {
            ...userState,
            profile: {
              ...userState.profile,
              isLocked: action === 'lock'
            }
          }
        }
      };
    });
  };

  const globalUsers = Object.values(db.users).map(u => u.profile);

  return (
    <AuthContext.Provider value={{
      user,
      firebaseUser,
      loading,
      bankAccounts,
      transactions,
      tasks,
      notifications,
      globalWithdrawals: db.globalWithdrawals,
      globalTasks: db.globalTasks,
      globalUsers,
      loginWithGoogle,
      loginWithFacebook,
      loginWithEmail,
      registerWithEmail,
      logout,
      linkBankAccount,
      removeBankAccount,
      withdrawMoney,
      depositMoney,
      completeTask,
      buyService,
      updateProfile,
      markNotificationAsRead,
      adminUpdateWithdrawal,
      adminUpdateTask,
      adminUpdateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
