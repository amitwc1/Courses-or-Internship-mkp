import React, { useState } from 'react';
import VerificationForm from '../components/VerificationForm';
import CertificateDetails from '../components/CertificateDetails';
import ErrorResult from '../components/ErrorResult';
import Footer from '../components/Footer';
import Logo from '../components/Logo';
import type { VerificationResponse } from '../types';

const VerificationPage: React.FC = () => {
  const [verificationResult, setVerificationResult] = useState<VerificationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerificationComplete = (result: VerificationResponse) => {
    setVerificationResult(result);
  };

  const resetVerification = () => {
    setVerificationResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-grow flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <Logo size="medium" />
          </div>
          
          <div className="bg-white shadow-card rounded-lg p-8">
            <h2 className="text-2xl font-bold text-center text-secondary-700 mb-8">
              Verify a Certificate
            </h2>
            
            {!verificationResult && (
              <VerificationForm 
                onVerificationComplete={handleVerificationComplete}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            )}
            
            {verificationResult && verificationResult.success && verificationResult.certificate && (
              <CertificateDetails 
                certificate={verificationResult.certificate} 
                onReset={resetVerification} 
              />
            )}
            
            {verificationResult && !verificationResult.success && (
              <ErrorResult 
                message={verificationResult.message} 
                onReset={resetVerification} 
              />
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default VerificationPage;