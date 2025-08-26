export interface Certificate {
  id: number;
  serialNumber: string;
  recipientName: string;
  courseName: string;
  issueDate: string;
  expiryDate?: string;
  status: 'valid' | 'expired' | 'revoked';
  issuerName: string;
  additionalInfo?: string;
}

export interface VerificationResponse {
  success: boolean;
  message: string;
  certificate?: Certificate;
}