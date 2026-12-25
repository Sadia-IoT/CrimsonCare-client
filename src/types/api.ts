export interface HealthResponse {
  status: "ok";
  service: "crimsoncare-server";
  database: "connected" | "disconnected";
  timestamp: string;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  summary?: {
    totalMinor: number;
    count: number;
    currency: string;
  };
}

export interface District {
  id: string;
  name: string;
}

export interface DonationRequestSummary {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: "pending" | "inprogress" | "done" | "canceled";
}

export interface DonationRequestDetail extends DonationRequestSummary {
  hospitalName: string;
}

export interface DonorSummary {
  _id: string;
  name: string;
  avatarUrl?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
}

export type DonationStatus = DonationRequestSummary["status"];

export interface FundingRow {
  _id: string;
  userName: string;
  amountMinor: number;
  currency: string;
  fundingDate: string;
}
