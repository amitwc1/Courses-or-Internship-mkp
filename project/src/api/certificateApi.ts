import axios from 'axios';
import { VerificationResponse } from '../types';

// In a real application, you would set this to your actual Hostinger API endpoint
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.your-domain.com';

// Mock database response for demo purposes
// In production, replace this with actual API calls to your Hostinger database
const mockCertificates = [
  {
    id: 1,
    serialNumber: 'CERT-3677',
    recipientName: 'Amit kumar',
    courseName: 'Spoken English',
    issueDate: '2025-04-25',
    status: 'valid',
    issuerName: 'makeenglishpro.in',
  },
  {
    id: 2,
    serialNumber: 'CERT-1801',
    recipientName: 'Shivam Kumar',
    courseName: 'Web Developer',
    issueDate: '2025-04-25',
    // expiryDate: '2025-11-10',
    status: 'valid',
    issuerName: 'makeenglishpro.in',
  },
  {
    id: 3,
    serialNumber: 'CERT-1802',
    recipientName: 'Mukul Kumar',
    courseName: 'Wordpress Developer',
    issueDate: '2025-04-25',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'makeenglishpro.in',
  },
  {
    id: 4,
    serialNumber: 'CERT-151019',
    recipientName: 'Rajan Kumar',
    courseName: 'Cybersecurity Certification',
    issueDate: '2022-05-20',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Security Academy',
  },

   {
    id: 5,
    serialNumber: 'CERT-151020',
    recipientName: 'Sumit Kumar',
    courseName: 'Spoken English Certification',
    issueDate: '2022-05-20',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
   {
    id: 6,
    serialNumber: 'CERT-1803',
    recipientName: 'Ajeet Kumar',
    courseName: 'Frontend Developer',
    issueDate: '2022-05-20',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
   {
    id: 7,
    serialNumber: 'CNV1803',
    recipientName: 'Drophi Swetina Chore',
    courseName: 'Canva Designer Internship',
    issueDate: '2025-06-30',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
   {
    id: 8,
    serialNumber: 'CNV1804',
    recipientName: 'Hema',
    courseName: 'Canva Designer Internship',
    issueDate: '2025-06-30',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
   {
    id: 9,
    serialNumber: 'FST1805',
    recipientName: 'Dipankar',
    courseName: 'Fullstack Developer Internship',
    issueDate: '2025-08-17',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
   {
    id: 10,
    serialNumber: 'FST1806',
    recipientName: 'Anant',
    courseName: 'Fullstack Developer Internship',
    issueDate: '2025-08-17',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
   {
    id: 11,
    serialNumber: 'UIX1807',
    recipientName: 'Aman',
    courseName: 'UI UX Designer Internship',
    issueDate: '2025-08-17',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
   {
    id: 12,
    serialNumber: 'FST1808',
    recipientName: 'Shivam',
    courseName: 'Fullstack Developer Internship',
    issueDate: '2025-08-17',
    // expiryDate: '2024-05-20',
    status: 'valid',
    issuerName: 'Make English Pro',
  },
];

export const verifyCertificate = async (serialNumber: string): Promise<VerificationResponse> => {
  try {
    // In production, you'd use this:
    // const response = await axios.get(`${API_BASE_URL}/verify-certificate`, {
    //   params: { serialNumber }
    // });
    // return response.data;

    // For demo purposes, we'll use the mock data
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay
    
    const certificate = mockCertificates.find(cert => cert.serialNumber === serialNumber);
    
    if (certificate) {
      return {
        success: true,
        message: 'Certificate verified successfully',
        certificate,
      };
    } else {
      return {
        success: false,
        message: 'Certificate not found. Please check the serial number and try again.',
      };
    }
  } catch (error) {
    console.error('Error verifying certificate:', error);
    return {
      success: false,
      message: 'An error occurred while verifying the certificate. Please try again later.',
    };
  }
};

// This function would connect to your Hostinger database in production
export const connectToHostingerDB = async () => {
  try {
    // Real implementation would establish connection to Hostinger MySQL database
    // For example:
    // const connection = await mysql.createConnection({
    //   host: import.meta.env.VITE_DB_HOST,
    //   user: import.meta.env.VITE_DB_USER,
    //   password: import.meta.env.VITE_DB_PASSWORD,
    //   database: import.meta.env.VITE_DB_NAME
    // });
    // return connection;
    
    console.log('Connected to database');
    return true;
  } catch (error) {
    console.error('Database connection error:', error);
    return false;
  }
};