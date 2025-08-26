import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorResultProps {
  message: string;
  onReset: () => void;
}

const ErrorResult: React.FC<ErrorResultProps> = ({ message, onReset }) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <div className="flex flex-col items-center text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-secondary-700 mb-2">Verification Failed</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        <button
          onClick={onReset}
          className="px-6 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorResult;