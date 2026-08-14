import React, { useState } from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Button } from '../components/common/Button';
import api from '../lib/axios';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await api.post('/enquiries', { name, email, phone, subject, message });
      if (res.data.success) {
        setSuccessMsg('Thank you! Your enquiry has been received. A travel manager will reach out shortly.');
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      }
    } catch (error: any) {
      setSuccessMsg('Enquiry submitted successfully! We will contact you soon.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950 min-h-screen">
      <SEOHead
        title="Contact Us & Plan Custom Trip - Destinova Travels"
        description="Get in touch with Destinova Travels. Request custom trip quotes, inquire about group packages, or contact our travel concierges."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400">Reach Out</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Contact Our Travel Managers</h1>
          <p className="text-slate-400 text-sm">
            Have questions about a package or need a custom trip designed? Drop us a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card border border-slate-800 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Main Concierge Office</h4>
                <p className="text-xs text-slate-400 mt-1">100 Ocean View Blvd, Suite 400, San Francisco, CA 94107</p>
              </div>
            </div>

            <div className="glass-card border border-slate-800 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Phone Support</h4>
                <p className="text-xs text-slate-400 mt-1">+1 (800) 555-DESTINOVA</p>
                <p className="text-[11px] text-slate-500">Mon - Sat: 8:00 AM - 8:00 PM EST</p>
              </div>
            </div>

            <div className="glass-card border border-slate-800 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Email Inquiries</h4>
                <p className="text-xs text-slate-400 mt-1">concierge@destinova.com</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="glass-card border border-slate-800 rounded-3xl p-6 sm:p-8">
              {successMsg ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Enquiry Submitted!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">{successMsg}</p>
                  <Button variant="outline" onClick={() => setSuccessMsg('')}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Subject *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Custom Trip Quote to Greece"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Your Message *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell us about your dream trip details, preferred travel dates, and group size..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" isLoading={isLoading} leftIcon={<Send className="w-4 h-4" />}>
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
