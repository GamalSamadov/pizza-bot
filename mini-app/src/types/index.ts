// Backenddan keladigan pizza
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

// Savatdagi element
export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

// Mijozning oldingi buyurtmasi
export interface Order {
  id: number;
  items: CartItem[];
  total: number;
  location: string;
  customerName: string;
  customerPhone: string;
  status: string;
  createdAt: string;
}

// Buyurtma yuborish uchun ma'lumot
export interface CreateOrderPayload {
  telegramId: string;
  customerName: string;
  customerPhone: string;
  location: string;
  items: CartItem[];
  total: number;
}

// Telegram WebApp obyektining bizga kerakli qismi
export interface TelegramUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: { user?: TelegramUser };
  ready: () => void;
  expand: () => void;
  close: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  showAlert: (message: string, cb?: () => void) => void;
  HapticFeedback?: {
    impactOccurred: (style: "light" | "medium" | "heavy") => void;
    notificationOccurred: (type: "error" | "success" | "warning") => void;
  };
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}
