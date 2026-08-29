import React, { useState, useEffect } from 'react';
import { Settings, Save, CheckCircle2, Shield, Mail, Phone, DollarSign } from 'lucide-react';
import { getAdminSettings, saveAdminSettings } from '../../lib/adminData';

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    internshipFee: 1499,
    contactEmail: 'support@skillsetgo.com',
    supportPhone: '+91 98765 43210',
    supportInfo: 'Our support team is available Monday through Saturday, 9:00 AM to 7:00 PM IST.',
    paymentInstructions: 'UPI ID: skillsetgo@upi | Bank Transfer: HDFC Bank A/C 50200012345678, IFSC: HDFC0001234',
    autoVerifyFreeTrack: true
  });
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    async function load() {
      const s = await getAdminSettings();
      if (s) setSettings(s);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveAdminSettings(settings);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Platform Configuration & Settings</h1>
        <p className="text-sm text-slate-400">Configure global internship fees, support contact details, and payment instructions.</p>
      </div>

      {savedMsg && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-sm rounded-xl font-medium flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-indigo-400" /> Verified Internship Fee (₹)
            </label>
            <input
              type="number"
              value={settings.internshipFee}
              onChange={(e) => setSettings({ ...settings, internshipFee: Number(e.target.value) })}
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
            />
            <p className="text-xs text-slate-500 mt-1">Standard verified track fee shown to students during application.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-indigo-400" /> Contact Email
            </label>
            <input
              type="email"
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-indigo-400" /> Support Phone / WhatsApp
            </label>
            <input
              type="text"
              value={settings.supportPhone}
              onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl border border-slate-800 self-center">
            <div>
              <h4 className="text-sm font-semibold text-white">Auto-Activate Free Track</h4>
              <p className="text-xs text-slate-400">Automatically activate free experience enrollments upon submission.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoVerifyFreeTrack}
              onChange={(e) => setSettings({ ...settings, autoVerifyFreeTrack: e.target.checked })}
              className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Payment Instructions & UPI / Bank Details</label>
          <textarea
            rows={3}
            value={settings.paymentInstructions}
            onChange={(e) => setSettings({ ...settings, paymentInstructions: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 font-mono focus:ring-indigo-500"
          />
          <p className="text-xs text-slate-500 mt-1">Displayed on the application and payment modal for verified track students.</p>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Support Information & Help Text</label>
          <textarea
            rows={2}
            value={settings.supportInfo}
            onChange={(e) => setSettings({ ...settings, supportInfo: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            className="py-3 px-6 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-950/50 flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};
