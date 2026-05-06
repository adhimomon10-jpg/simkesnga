/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Calendar, User, Building, Phone, Mail, MessageSquare } from 'lucide-react';

export default function DemoBooking() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-primary-50/30 min-h-screen py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div className="uppercase">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-7xl font-black text-gray-900 mb-8 italic tracking-tighter leading-none">
                Langkah Pertama Menuju <span className="text-primary-600 font-black italic">Digitalisasi.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-12 italic font-bold leading-relaxed max-w-lg">
                Jadwalkan demo 30 menit melalui video call atau on-site. Kami akan menunjukkan bagaimana SIMKES Puskesmas bekerja untuk Anda.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="h-14 w-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary-600 shrink-0 transition-transform hover:rotate-12">
                    <Calendar size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black italic uppercase tracking-tighter">Pilih Waktu Anda</h4>
                    <p className="text-gray-500 italic font-medium leading-relaxed">Fleksibel sesuai jadwal Kepala Puskesmas atau Admin IT Anda.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="h-14 w-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary-600 shrink-0 transition-transform hover:rotate-12">
                    <MessageSquare size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black italic uppercase tracking-tighter">Konsultasi Gratis</h4>
                    <p className="text-gray-500 italic font-medium leading-relaxed">Diskusi mengenai kebutuhan spesifik Puskesmas Anda tanpa biaya.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-14 rounded-[3.5rem] shadow-2xl border border-gray-100 relative"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="text-3xl font-black mb-2 italic uppercase tracking-tighter">Formulir <span className="text-primary-600 italic">Booking</span></h3>
                  <p className="text-gray-500 mb-10 italic font-bold">Lengkapi data di bawah ini:</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 italic tracking-widest pl-2">Nama Lengkap</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input required className="w-full bg-gray-50 border border-transparent focus:border-primary-600 focus:bg-white p-4 pl-12 rounded-2xl italic font-bold outline-none transition-all" type="text" placeholder="Contoh: dr. Setiawan" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 italic tracking-widest pl-2">Instansi</label>
                        <div className="relative">
                          <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input required className="w-full bg-gray-50 border border-transparent focus:border-primary-600 focus:bg-white p-4 pl-12 rounded-2xl italic font-bold outline-none transition-all" type="text" placeholder="Pukesmas / Klinik..." />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 italic tracking-widest pl-2">WhatsApp</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input required className="w-full bg-gray-50 border border-transparent focus:border-primary-600 focus:bg-white p-4 pl-12 rounded-2xl italic font-bold outline-none transition-all" type="tel" placeholder="08XXXXXXXXXX" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 italic tracking-widest pl-2">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input required className="w-full bg-gray-50 border border-transparent focus:border-primary-600 focus:bg-white p-4 pl-12 rounded-2xl italic font-bold outline-none transition-all" type="email" placeholder="email@instansi.com" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-gray-400 italic tracking-widest pl-2">Kebutuhan Utama</label>
                      <select className="w-full bg-gray-50 border border-transparent focus:border-primary-600 focus:bg-white p-4 rounded-2xl italic font-bold outline-none transition-all appearance-none cursor-pointer">
                        <option>Demo Software SIMKES</option>
                        <option>Konsultasi Integrasi BPJS</option>
                        <option>Migrasi E-Rekam Medis</option>
                        <option>Cek Harga Paket Dinas</option>
                      </select>
                    </div>

                    <button
                      disabled={loading}
                      type="submit"
                      className="w-full py-5 rounded-2xl bg-primary-600 text-white font-black hover:bg-primary-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary-100 uppercase italic tracking-tighter text-xl"
                    >
                      {loading ? (
                        <span className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      ) : (
                        <>Kirim Permintaan <Send size={22} /></>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-10 uppercase"
                >
                  <div className="h-28 w-28 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-10 shadow-lg shadow-green-100 animate-bounce">
                    <CheckCircle2 size={56} />
                  </div>
                  <h3 className="text-4xl font-black mb-6 italic tracking-tighter">Berhasil Terkirim!</h3>
                  <p className="text-gray-500 text-lg mb-10 italic font-bold leading-relaxed max-w-sm mx-auto">
                    Tim kami akan menghubungi Anda melalui WhatsApp dalam waktu kurang dari 24 jam untuk konfirmasi jadwal.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary-600 font-black italic tracking-widest text-xs uppercase hover:underline"
                  >
                    Kembali Ke Form
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
