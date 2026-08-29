import React, { useEffect, useState } from 'react';
import { CreditCard, CheckCircle2, XCircle, Clock, ExternalLink, Search, MessageSquare, Check, X } from 'lucide-react';
import { PaymentRecord, PageRoute } from '../../types';
import { fetchAllPayments, updatePaymentStatus } from '../../lib/adminData';

export const AdminPayments: React.FC = () => {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [noteModalPayment, setNoteModalPayment] = useState<PaymentRecord | null>(null);
  const [adminNote, setAdminNote] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchAllPayments();
      setPayments(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleVerify = async (id: string) => {
    const { error } = await updatePaymentStatus(id, 'verified', 'Payment verified successfully by admin.');
    if (!error) {
      setSuccessMsg('Payment verified and enrollment activated successfully!');
      const updated = await fetchAllPayments();
      setPayments(updated);
      setTimeout(() => setSuccessMsg(null), 3500);
    }
  };

  const handleReject = async (id: string) => {
    const { error } = await updatePaymentStatus(id, 'rejected', 'Payment rejected due to invalid transaction reference or mismatch.');
    if (!error) {
      setSuccessMsg('Payment marked as rejected.');
      const updated = await fetchAllPayments();
      setPayments(updated);
      setTimeout(() => setSuccessMsg(null), 3500);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Manual Payment Verification</h1>
        <p className="text-sm text-slate-400">Review UPI or bank transfer transactions submitted by students for Verified Track enrollments.</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-sm rounded-xl font-medium">
          {successMsg}
        </div>
      )}

      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="p-4">Student & Email</th>
                <th className="p-4">Internship Program</th>
                <th className="p-4">Amount / Ref</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">No payment records found.</td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-900/60 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-white">{p.student_name}</div>
                      <div className="text-xs text-slate-400">{p.student_email}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-slate-200">{p.internship_title}</div>
                      {p.notes && <div className="text-xs text-slate-500 italic mt-0.5">{p.notes}</div>}
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-indigo-400">₹{p.amount}</div>
                      <div className="text-xs text-slate-400 font-mono">{p.transaction_reference}</div>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        p.payment_status === 'verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        p.payment_status === 'rejected' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {p.payment_status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400 text-xs">
                      {new Date(p.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {p.payment_status !== 'verified' && (
                          <button
                            onClick={() => handleVerify(p.id)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors border border-emerald-500/30"
                          >
                            <Check className="w-3.5 h-3.5" /> Verify
                          </button>
                        )}
                        {p.payment_status !== 'rejected' && (
                          <button
                            onClick={() => handleReject(p.id)}
                            className="px-3 py-1.5 rounded-xl bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors border border-red-500/30"
                          >
                            <X className="w-3.5 h-3.5" /> Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
