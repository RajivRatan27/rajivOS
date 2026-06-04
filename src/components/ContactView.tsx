/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PERSONAL_BIO } from '../data';
import { Mail, Linkedin, Github, Send, Terminal, FileCode, CheckCircle } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all configuration parameters.");
      return;
    }
    
    setIsLoading(true);
    // Simulate high-speed socket stream write
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  const socialLinks = [
    { name: "Email", val: PERSONAL_BIO.email, icon: Mail, type: "primary", href: `mailto:${PERSONAL_BIO.email}` },
    { name: "LinkedIn Link", val: "linkedin.com/in/rajiv-ratan-pydi", icon: Linkedin, type: "network", href: PERSONAL_BIO.linkedin },
    { name: "GitHub Repository", val: "github.com/rajiv-ratan", icon: Github, type: "source", href: PERSONAL_BIO.github }
  ];

  return (
    <div className="space-y-6 p-1">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Contact info registry directories */}
        <div className="flex-1 space-y-4 font-mono select-none">
          <div className="text-xs text-slate-400 border-b border-slate-800 pb-2 flex items-center gap-1.5 font-mono">
            <Terminal size={14} className="text-[#38bdf8]" />
            <span>SOCKET DIRECTORY: DIRECT LINK SYSTEMS</span>
          </div>

          <div className="space-y-3">
            {socialLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 bg-slate-900 border border-slate-800 hover:border-[#38bdf8] rounded-xl hover:bg-slate-900/90 transition-all group"
                  id={`social_${idx}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2 bg-[#1e293b] text-[#38bdf8] rounded-lg group-hover:scale-105 transition-transform shrink-0">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold font-mono">
                          {link.type}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      </div>
                      <h4 className="text-xs font-bold text-[#f8fafc] font-sans truncate">
                        {link.name}
                      </h4>
                      <p className="text-[11px] text-[#cbd5e1]/60 truncate select-text">
                        {link.val}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="p-3.5 bg-[#f59e0b]/5 border border-[#f59e0b]/20 text-[#f59e0b] rounded-xl text-xs font-sans leading-relaxed">
            📢 <strong>Recruiter Alert:</strong> Rajiv is actively seeking internship or software roles for 2026. Custom socket routes are authenticated and active!
          </div>
        </div>

        {/* Messaging system dashboard form */}
        <div className="flex-1 border border-slate-800 bg-[#111827]/40 rounded-xl p-5 md:p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs font-mono text-slate-400">
            <FileCode size={13} className="text-[#22c55e]" />
            <span>MESSAGE STREAM PROTOCOLS</span>
          </div>

          {isSubmitted ? (
            <div className="py-8 text-center space-y-3 font-mono">
              <CheckCircle size={40} className="text-[#22c55e] mx-auto animate-bounce" />
              <h4 className="text-[#22c55e] text-sm font-bold uppercase tracking-wide">STREAM COMMITTED SUCCESS</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-xs mx-auto">
                Rajiv has received your network packet! He will compile your request and return a socket stream within 12 hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-3 text-xs bg-slate-800 hover:bg-slate-705 text-slate-300 border border-slate-700 px-3 py-1.5 rounded"
              >
                Send Another Packet
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs md:text-sm">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-mono font-bold block">NAME_STRING:</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Recruiter Name / Tech Firm"
                  className="w-full bg-[#111827] border border-slate-700 focus:border-[#38bdf8] outline-none text-slate-200 rounded px-3.5 py-2 placeholder-slate-600 transition-colors text-xs md:text-sm select-text font-mono"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-mono font-bold block">EMAIL_ADDRESS:</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@enterprise.com"
                  className="w-full bg-[#111827] border border-slate-700 focus:border-[#38bdf8] outline-none text-slate-200 rounded px-3.5 py-2 placeholder-slate-600 transition-colors text-xs md:text-sm select-text font-mono"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-mono font-bold block">MESSAGE_BUFFER:</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write message stream description..."
                  rows={4}
                  className="w-full bg-[#111827] border border-slate-700 focus:border-[#38bdf8] outline-none text-slate-200 rounded px-3.5 py-2 placeholder-slate-600 transition-colors text-xs md:text-sm select-text font-mono resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-gradient-to-r from-[#22c55e] to-emerald-500 hover:brightness-110 text-slate-900 hover:text-black hover:scale-101 active:scale-99 transition-all font-mono font-bold text-xs rounded-md shadow-lg flex items-center justify-center gap-2 cursor-pointer select-none"
              >
                {isLoading ? (
                  <span>TRANSMITTING PACKETS...</span>
                ) : (
                  <>
                    <Send size={12} />
                    <span>WRITE TO PORTFOLIO SOCKET</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
