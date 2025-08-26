import React from 'react';
import { Info } from 'lucide-react';

interface InfoAlertProps {
  title?: string;
  message: string;
}

const InfoAlert: React.FC<InfoAlertProps> = ({ 
  title = 'Information', 
  message 
}) => {
  return (
    <div className="rounded-md bg-blue-50 p-4 mb-6">
      <div className="flex">
        <div className="flex-shrink-0">
          <Info className="h-5 w-5 text-blue-400" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-blue-800">{title}</h3>
          <div className="mt-2 text-sm text-blue-700">
            <p>{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoAlert;