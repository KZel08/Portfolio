import React, { useState } from 'react';
import { ArrowLeft, Mail, Send, CheckCircle, AlertCircle, MapPin, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Navigation/SocialIcons';

interface ContactViewProps {
  onBack: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit form');
      }
      setStatus('success');
      setFeedback(data.message || 'Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setFeedback(err.message || 'An error occurred. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#513229]/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#F4F1E2] border-2 border-[#513229] rounded-2xl shadow-2xl overflow-hidden my-auto text-[#513229]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#D7D4B1] bg-[#FCE6B7]/60">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-[#513229] hover:bg-[#F4F1E2] transition-colors px-3 py-1.5 rounded-lg bg-[#F4F1E2]/80 border border-[#513229]/20 shadow-xs"
          >
            <ArrowLeft size={14} /> Back to Desk
          </button>
          <span className="text-xs font-mono font-bold text-[#513229] bg-[#D8EBF9] px-2.5 py-1 rounded-full border border-[#513229]/30">
            Get in Touch
          </span>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#513229] tracking-tight">
              Let's Connect & Collaborate
            </h1>
            <p className="text-[#513229]/80 text-xs sm:text-sm mt-1 font-medium">
              Have an engineering opportunity, technical question, or freelance project? Drop a message directly to my desk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Contact details */}
            <div className="md:col-span-2 space-y-4">
              <div className="bg-[#D8EBF9]/40 border border-[#D7D4B1] rounded-xl p-4 space-y-3 shadow-xs">
                <div className="flex items-center gap-3 text-xs text-[#513229]">
                  <div className="w-8 h-8 rounded-lg bg-[#FCE6B7] border border-[#513229]/20 flex items-center justify-center text-[#513229] shrink-0 font-bold shadow-xs">
                    <Mail size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#513229]/70 uppercase font-mono font-bold">Email</p>
                    <a href="mailto:jainkunal2790@gmail.com" className="font-bold hover:underline">
                      jainkunal2790@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#513229]">
                  <div className="w-8 h-8 rounded-lg bg-[#FCE6B7] border border-[#513229]/20 flex items-center justify-center text-[#513229] shrink-0 font-bold shadow-xs">
                    <Phone size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#513229]/70 uppercase font-mono font-bold">Phone</p>
                    <a href="tel:+918209771947" className="font-bold hover:underline font-mono">
                      +91-8209771947
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#513229]">
                  <div className="w-8 h-8 rounded-lg bg-[#D7D4B1] border border-[#513229]/20 flex items-center justify-center text-[#513229] shrink-0 font-bold shadow-xs">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#513229]/70 uppercase font-mono font-bold">Location</p>
                    <p className="font-bold">Chandigarh / Lucknow, India</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href="https://github.com/KZel08"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#F4F1E2] border-2 border-[#513229]/20 text-xs font-bold text-[#513229] hover:bg-[#FCE6B7] transition-colors shadow-xs"
                >
                  <GithubIcon size={15} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/jkunal08?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#F4F1E2] border-2 border-[#513229]/20 text-xs font-bold text-[#513229] hover:bg-[#FCE6B7] transition-colors shadow-xs"
                >
                  <LinkedinIcon size={15} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-3.5 bg-[#D7D4B1]/20 p-5 rounded-xl border border-[#D7D4B1]">
                {status === 'success' && (
                  <div className="p-3 rounded-lg bg-[#D7D4B1] border border-[#513229]/30 text-[#513229] text-xs font-bold flex items-center gap-2">
                    <CheckCircle size={15} /> {feedback}
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-3 rounded-lg bg-[#FCE6B7] border border-[#513229]/40 text-[#513229] text-xs font-bold flex items-center gap-2">
                    <AlertCircle size={15} /> {feedback}
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Sharma"
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] placeholder:text-[#513229]/40 focus:outline-none focus:border-[#513229] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] placeholder:text-[#513229]/40 focus:outline-none focus:border-[#513229] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry / Hiring"
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] placeholder:text-[#513229]/40 focus:outline-none focus:border-[#513229] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Kunal, I saw your projects and would like to talk about..."
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] placeholder:text-[#513229]/40 focus:outline-none focus:border-[#513229] transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-2.5 rounded-lg bg-[#513229] hover:bg-[#684136] disabled:opacity-50 text-[#F4F1E2] font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Send size={14} /> {status === 'submitting' ? 'Transmitting...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
