import React from 'react';
import { Calendar, User, Award, CheckCircle, XCircle, Clock } from 'lucide-react';
import type { Certificate } from '../types';

interface CertificateDetailsProps {
  certificate: Certificate;
  onReset: () => void;
}

const CertificateDetails: React.FC<CertificateDetailsProps> = ({ 
  certificate, 
  onReset 
}) => {
  const { 
    recipientName, 
    courseName, 
    issueDate, 
    expiryDate, 
    status, 
    issuerName, 
    serialNumber, 
    additionalInfo 
  } = certificate;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'expired':
        return <Clock className="h-6 w-6 text-orange-500" />;
      case 'revoked':
        return <XCircle className="h-6 w-6 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'valid':
        return 'Valid';
      case 'expired':
        return 'Expired';
      case 'revoked':
        return 'Revoked';
      default:
        return 'Unknown';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'valid':
        return 'text-green-500';
      case 'expired':
        return 'text-orange-500';
      case 'revoked':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-secondary-700">Certificate Details</h2>
        <div className="flex items-center">
          <span className={`font-medium mr-2 ${getStatusColor()}`}>
            {getStatusText()}
          </span>
          {getStatusIcon()}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-start">
          <User className="h-5 w-5 text-primary-500 mt-0.5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Recipient</p>
            <p className="text-lg font-medium text-secondary-800">{recipientName}</p>
          </div>
        </div>

        <div className="flex items-start">
          <Award className="h-5 w-5 text-primary-500 mt-0.5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Courses or Internship</p>
            <p className="text-lg font-medium text-secondary-800">{courseName}</p>
          </div>
        </div>

        <div className="flex items-start">
          <Calendar className="h-5 w-5 text-primary-500 mt-0.5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Issue Date</p>
            <p className="text-lg font-medium text-secondary-800">{formatDate(issueDate)}</p>
          </div>
        </div>

        {expiryDate && (
          <div className="flex items-start">
            <Calendar className="h-5 w-5 text-primary-500 mt-0.5 mr-3" />
            <div>
              <p className="text-sm text-gray-500">Expiry Date</p>
              <p className="text-lg font-medium text-secondary-800">{formatDate(expiryDate)}</p>
            </div>
          </div>
        )}

        <div className="flex items-start">
          <Award className="h-5 w-5 text-primary-500 mt-0.5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Issuer</p>
            <p className="text-lg font-medium text-secondary-800">{issuerName}</p>
          </div>
        </div>

        <div className="flex items-start">
          <Award className="h-5 w-5 text-primary-500 mt-0.5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Serial Number</p>
            <p className="text-lg font-medium text-secondary-800">{serialNumber}</p>
          </div>
        </div>

        {additionalInfo && (
          <div className="flex items-start">
            <Award className="h-5 w-5 text-primary-500 mt-0.5 mr-3" />
            <div>
              <p className="text-sm text-gray-500">Additional Information</p>
              <p className="text-lg font-medium text-secondary-800">{additionalInfo}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8">
        <button
          onClick={onReset}
          className="w-full py-2 text-white rounded-md transition-all duration-300 bg-gradient-to-r from-secondary-700 to-secondary-900 hover:from-secondary-800 hover:to-black"
        >
          Verify Another Certificate
        </button>
      </div>
    </div>
  );
};

export default CertificateDetails;