export type InvoiceStatus = "draft" | "sent" | "paid";

export interface Customer {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  address: string | null;
  created_at: string;
}

export interface InvoiceItem {
  id: string;
  invoice_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
}

export interface Invoice {
  id: string;
  user_id: string;
  customer_id: string;
  invoice_number: string;
  issue_date: string;
  due_date: string | null;
  status: InvoiceStatus;
  notes: string | null;
  created_at: string;
  customer?: Customer;
  items?: InvoiceItem[];
}

export interface ProfileWithBusiness {
  role: string | null;
  full_name: string | null;
  business_name: string | null;
  business_logo_url: string | null;
  business_address: string | null;
}
