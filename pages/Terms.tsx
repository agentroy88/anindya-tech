import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-300">
      <h1 className="text-3xl font-bold text-white mb-8">Terms & Conditions</h1>
      
      <div className="space-y-6 text-sm leading-relaxed">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-bold text-white mt-8">1. Introduction</h2>
        <p>
          Welcome to Anindya Tech. By accessing our website and purchasing our products, you agree to be bound by these Terms and Conditions.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">2. Intellectual Property</h2>
        <p>
          All content, including source codes, notes, designs, and text, is the intellectual property of Anindya Kumar Aich and Anindya Tech.
        </p>
        <p>
          <strong>License:</strong> When you purchase a digital product, you are granted a non-exclusive, non-transferable license to use the product for personal or commercial projects (as specified in the product description). You may NOT redistribute, resell, or share the source files publicly.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">3. Limitation of Liability</h2>
        <p>
          Anindya Tech shall not be liable for any indirect, incidental, or consequential damages arising out of the use or inability to use our products.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">4. Governing Law</h2>
        <p>
          These terms shall be governed by and construed in accordance with the laws of India. Any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts in India.
        </p>

        <h2 className="text-xl font-bold text-white mt-8">5. Changes to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. Continued use of the website constitutes agreement to the new terms.
        </p>
      </div>
    </div>
  );
};

export default Terms;