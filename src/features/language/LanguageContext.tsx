import React, { createContext, useCallback, useContext, useState } from 'react';

export type AppLanguage = 'vi' | 'en';

export interface Translations {
  tabs: {
    home: string;
    products: string;
    scan: string;
    orders: string;
    profile: string;
  };
  profile: {
    editProfile: string;
    accountSecurity: string;
    security: string;
    securityValue: string;
    securityAlert: string;
    manageDevices: string;
    manageDevicesValue: string;
    manageDevicesAlert: string;
    manageStaff: string;
    manageStaffValue: string;
    manageStaffAlert: string;
    preferences: string;
    language: string;
    languageName: string;
    chooseLanguageTitle: string;
    chooseLanguageMsg: string;
    theme: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    chooseThemeTitle: string;
    chooseThemeMsg: string;
    privacyPolicy: string;
    privacyPolicyAlert: string;
    support: string;
    instruction: string;
    instructionAlert: string;
    helpSupport: string;
    helpSupportAlert: string;
    cancel: string;
    logout: string;
    logoutConfirm: string;
  
  };
  scan: {
    title: string;
    subtitle: string;
    goToCatalog: string;
  };
}

const DICTIONARY: Record<AppLanguage, Translations> = {
  vi: {
    tabs: {
      home: 'Trang chủ',
      products: 'Sản phẩm',
      scan: 'Quét mã',
      orders: 'Phiếu bán',
      profile: 'Hồ sơ',
    },
    profile: {
      editProfile: 'Sửa hồ sơ',
      accountSecurity: 'Tài khoản & Bảo mật',
      security: 'Bảo mật',
      securityValue: 'Mật khẩu & 2FA',
      securityAlert: 'Đổi mật khẩu',
      manageDevices: 'Quản lý thiết bị',
      manageDevicesValue: '2 đang hoạt động',
      manageDevicesAlert: 'Danh sách thiết bị',
      manageStaff: 'Quản lý nhân viên',
      manageStaffValue: '4 thành viên',
      manageStaffAlert: 'Danh sách nhân viên cửa hàng',
      preferences: 'Tùy chọn',
      language: 'Ngôn ngữ',
      languageName: 'Tiếng Việt',
      chooseLanguageTitle: 'Chọn ngôn ngữ',
      chooseLanguageMsg: 'Chọn ngôn ngữ hiển thị cho ứng dụng:',
      theme: 'Giao diện',
      themeLight: 'Sáng (Light)',
      themeDark: 'Tối (Dark)',
      themeSystem: 'Theo hệ thống',
      chooseThemeTitle: 'Chọn giao diện',
      chooseThemeMsg: 'Chọn chế độ hiển thị sáng hoặc tối:',
      privacyPolicy: 'Chính sách & Bảo mật',
      privacyPolicyAlert: 'Điều khoản sử dụng dịch vụ',
      support: 'Hỗ trợ',
      instruction: 'Hướng dẫn sử dụng ứng dụng',
      instructionAlert: 'Tài liệu hướng dẫn sử dụng',
      helpSupport: 'Trợ giúp & Hỗ trợ',
      helpSupportAlert: 'Liên hệ bộ phận hỗ trợ TSS',
      cancel: 'Hủy',
      logout: 'Đăng xuất',
      logoutConfirm: 'Bạn có chắc chắn muốn đăng xuất?',
    },
    scan: {
      title: 'Quét mã vạch sản phẩm',
      subtitle:
        'Tính năng quét mã vạch bằng camera sẽ kết nối khi tích hợp thiết bị/backend. Hiện tại bạn có thể tìm nhanh sản phẩm trong danh sách.',
      goToCatalog: 'Mở danh sách sản phẩm',
    },
  },
  en: {
    tabs: {
      home: 'Home',
      products: 'Products',
      scan: 'Scan',
      orders: 'Orders',
      profile: 'Profile',
    },
    profile: {
      editProfile: 'Edit Profile',
      accountSecurity: 'Account & Security',
      security: 'Security',
      securityValue: 'Password & 2FA',
      securityAlert: 'Change password',
      manageDevices: 'Manage devices',
      manageDevicesValue: '2 active',
      manageDevicesAlert: 'List of devices',
      manageStaff: 'Manage staff',
      manageStaffValue: '4 members',
      manageStaffAlert: 'List of store staff',
      preferences: 'Preferences',
      language: 'Language',
      languageName: 'English',
      chooseLanguageTitle: 'Choose Language',
      chooseLanguageMsg: 'Select your preferred app language:',
      theme: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSystem: 'System',
      chooseThemeTitle: 'Choose Theme',
      chooseThemeMsg: 'Select light or dark appearance:',
      privacyPolicy: 'Privacy & Policy',
      privacyPolicyAlert: 'Terms of service',
      support: 'Support',
      instruction: 'Instruction to use app',
      instructionAlert: 'User Manual',
      helpSupport: 'Help & Support',
      helpSupportAlert: 'Contact TSS Support',
      cancel: 'Cancel',
      logout: 'Log Out',
      logoutConfirm: 'Are you sure you want to log out of your account?',
    },
    scan: {
      title: 'Barcode Scanner',
      subtitle:
        'Camera barcode scanning will be enabled when integrated with hardware/backend. You can search products directly in the catalog.',
      goToCatalog: 'Browse Products',
    },
  },
};

interface LanguageContextValue {
  language: AppLanguage;
  t: Translations;
  setLanguage: (lang: AppLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>('vi');

  const setLanguage = useCallback((lang: AppLanguage) => {
    setLanguageState(lang);
  }, []);

  return (
    <LanguageContext.Provider
      value={{ language, t: DICTIONARY[language], setLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
