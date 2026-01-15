import React from 'react';

const RefundPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-300">
      <h1 className="text-3xl font-bold text-white mb-8">Refund & Cancellation Policy</h1>
      
      <div className="space-y-6 text-sm leading-relaxed">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <p>
          Thank you for shopping at Anindya Tech.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">1. Digital Products</h2>
        <p>
          We issue refunds for digital products within 7 days of the original purchase of the product ONLY if the file is corrupt or proven to be defective.
        </p>
        <p>
          <strong>Please note:</strong> Since we sell non-tangible, irrevocable digital goods (Source Codes, PDF Notes, Prompt Bundles), we do not generally issue refunds once the product is sent/downloaded. As a customer, you are responsible for understanding this upon purchasing any item at our site.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">2. Services</h2>
        <p>
          For custom services (Android App Development, Writing), cancellation requests must be made before the project has officially commenced. Once work has begun, deposits are non-refundable.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">3. Contact Support</h2>
        <p>
          If you have any issues with a download or a file, please contact us immediately. We are happy to resolve technical issues.<br/>
          <strong>Email:</strong> a.kumaraich@gmail.com
        </p>
      </div>
    </div>
  );
};

export default RefundPolicy;