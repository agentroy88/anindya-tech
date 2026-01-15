
import React, { useEffect, useState } from 'react';
import { AdminBackend } from '../../services/adminBackend';
import { AdminSettings } from '../../types';

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<AdminSettings>({
      businessName: '',
      supportEmail: '',
      upiId: '',
      qrCodeUrl: ''
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(AdminBackend.getSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    AdminBackend.saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold text-white mb-8">System Settings</h2>

      <form onSubmit={handleSave} className="space-y-8">
        <div className="bg-[#0B1121] p-6 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">Business Details</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Business Name</label>
                    <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                        value={settings.businessName} onChange={e => setSettings({...settings, businessName: e.target.value})} />
                </div>
                <div>
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Support Email</label>
                    <input type="email" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                        value={settings.supportEmail} onChange={e => setSettings({...settings, supportEmail: e.target.value})} />
                </div>
            </div>
        </div>

        <div className="bg-[#0B1121] p-6 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">Payment Configuration</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-1">UPI ID</label>
                    <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                        value={settings.upiId} onChange={e => setSettings({...settings, upiId: e.target.value})} />
                </div>
                <div>
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-1">QR Code Image URL</label>
                    <input type="url" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                        value={settings.qrCodeUrl} onChange={e => setSettings({...settings, qrCodeUrl: e.target.value})} />
                    <p className="text-xs text-slate-500 mt-2">Paste a direct link to your QR code image. You can upload it to Imgur or similar services.</p>
                </div>
                {settings.qrCodeUrl && (
                    <div className="mt-4 p-4 bg-white inline-block rounded-lg">
                        <img src={settings.qrCodeUrl} alt="QR Preview" className="w-32 h-32 object-contain" />
                    </div>
                )}
            </div>
        </div>

        <button 
            type="submit" 
            className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-8 rounded-xl transition shadow-lg shadow-brand-900/20"
        >
            {saved ? 'Changes Saved!' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
};

export default Settings;
