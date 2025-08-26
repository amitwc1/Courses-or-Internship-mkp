import React from 'react';
import { Award, Calendar, User } from 'lucide-react';

const SampleCertificate: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md border-2 border-primary-200 max-w-2xl mx-auto mb-8">
      <div className="text-center mb-8">
        <div className="text-primary-500 mb-4">
          <Award size={64} className="mx-auto" />
        </div>
        <h2 className="text-3xl font-bold text-secondary-700 mb-2">Certificate of Completion</h2>
        <p className="text-gray-600">This is to certify that</p>
      </div>

      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold text-secondary-600">Amit Kumar</h3>
        <p className="text-gray-600 mt-2">has successfully completed</p>
        <h4 className="text-xl font-medium text-primary-600 mt-2">Advanced Web Development</h4>
      </div>

      <div className="flex justify-center space-x-8 mb-8">
        <div className="text-center">
          <Calendar className="h-6 w-6 text-primary-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Issue Date</p>
          <p className="font-medium">December 15, 2023</p>
        </div>
        <div className="text-center">
          <User className="h-6 w-6 text-primary-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Issuer</p>
          <p className="font-medium">Spoken English</p>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500">
        <p>Certificate Serial Number: CERT-3677</p>
        <p className="mt-2">Verify this certificate at verify.makeenglishpro.com</p>
      </div>
    </div>
  );
};

export default SampleCertificate;