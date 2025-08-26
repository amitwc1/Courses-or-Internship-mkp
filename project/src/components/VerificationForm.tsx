import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { verifyCertificate } from '../api/certificateApi';
import type { VerificationResponse } from '../types';

interface VerificationFormProps {
  onVerificationComplete: (result: VerificationResponse) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const VerificationForm: React.FC<VerificationFormProps> = ({ 
  onVerificationComplete, 
  isLoading,
  setIsLoading
}) => {
  const [serialNumber, setSerialNumber] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!serialNumber.trim()) {
      setError('Please enter a certificate serial number');
      return;
    }
    
    setError('');
    setIsLoading(true);
    
    try {
      const result = await verifyCertificate(serialNumber);
      onVerificationComplete(result);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
      onVerificationComplete({
        success: false,
        message: 'An error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label 
            htmlFor="serial-number" 
            className="block text-lg font-medium text-secondary-500"
          >
            Enter Serial Number
          </label>
          <input
            id="serial-number"
            type="text"
            value={serialNumber}
            onChange={(e) => setSerialNumber(e.target.value)}
            placeholder="Enter certificate serial number"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            disabled={isLoading}
          />
          <p className="text-sm text-gray-500">
            The serial number can be found at the bottom of each certificate.
          </p>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-secondary-500 text-white py-3 px-4 rounded-md hover:bg-secondary-600 focus:outline-none focus:ring-2 focus:ring-secondary-400 focus:ring-opacity-50 transition-all flex items-center justify-center disabled:opacity-70"
        >
          {isLoading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Validating...
            </span>
          ) : (
            <span className="flex items-center">
              <Search size={18} className="mr-2" />
              Validate
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default VerificationForm;