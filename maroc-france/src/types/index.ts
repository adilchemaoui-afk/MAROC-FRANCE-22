export interface Shipment {
  id: number;
  user_id: string | null;
  tracking_number: string;
  type: string;
  origin: string;
  destination: string;
  weight: string | null;
  length: number | null;
  width: number | null;
  height: number | null;
  recipient_name: string;
  recipient_phone: string;
  recipient_address: string;
  status: string;
  price: number;
  currency: string;
  notes: string | null;
  is_paid: boolean;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: number;
  shipment_id: number;
  user_id: string | null;
  stripe_payment_intent_id: string | null;
  amount: number;
  status: string;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface TrackingUpdate {
  id: number;
  shipment_id: number;
  status: string;
  location: string | null;
  notes: string | null;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  postal_code: string | null;
  country: string | null;
  role: string;
  created_at: string;
}
