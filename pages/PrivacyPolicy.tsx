import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-300">
      <h1 className="text-3xl font-bold text-white mb-8">Privacy Policy</h1>
      
      <div className="space-y-6 text-sm leading-relaxed">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <p>
          Welcome to Anindya Tech ("we," "our," or "us"). We are committed to protecting your privacy and ensuring your personal information is handled in a safe and responsible manner. This Privacy Policy explains how we collect, use, and protect your information.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">1. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul className="list-disc list-inside ml-4 space-y-2">
          <li><strong>Personal Information:</strong> Name, email address, and contact details provided when you register, purchase a product, or contact us.</li>
          <li><strong>Usage Data:</strong> Information on how you access and use the website, including IP address, browser type, and pages visited.</li>
        </ul>

        <h2 className="text-xl font-bold text-white mt-8">2. How We Use Your Information</h2>
        <p>We use your data to:</p>
        <ul className="list-disc list-inside ml-4 space-y-2">
          <li>Provide and maintain our digital services.</li>
          <li>Process transactions and deliver digital goods.</li>
          <li>Send you updates, newsletters, and promotional materials (you can opt-out at any time).</li>
          <li>Respond to your comments and questions.</li>
        </ul>

        <h2 className="text-xl font-bold text-white mt-8">3. Data Security</h2>
        <p>
          We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">4. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at:<br/>
          <strong>Email:</strong> a.kumaraich@gmail.com
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;