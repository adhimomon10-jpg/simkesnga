/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Target, Users, Shield, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-24 container mx-auto px-4 md:px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center uppercase relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black text-gray-900 mb-8 italic tracking-tighter leading-none"
          >
            Mendukung <span className="text-primary-600 font-black italic">Visi</span> Indonesia Sehat.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 mb-12 italic font-bold leading-relaxed"
          >
            SIMKES Puskesmas lahir dari keinginan untuk membantu tenaga kesehatan fokus pada pasien, bukan pada tumpukan kertas laporan.
          </motion.p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 aspect-square">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200" alt="Team Work" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 h-64 w-64 bg-primary-200 rounded-full blur-[100px] opacity-40"></div>
            </div>
            
            <div className="uppercase">
              <h2 className="text-3xl md:text-5xl font-black mb-10 italic tracking-tighter leading-tight">Misi Kami: <span className="text-primary-600 italic">Efisien & Terjangkau</span></h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary-600 shrink-0">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black italic uppercase tracking-tighter mb-2">Fokus Pada User</h4>
                    <p className="text-gray-500 italic font-medium leading-relaxed">Kami mendesain fitur berdasarkan feedback dokter dan bidan di lapangan, bukan sekadar teori IT.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary-600 shrink-0">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black italic uppercase tracking-tighter mb-2">Integritas Data</h4>
                    <p className="text-gray-500 italic font-medium leading-relaxed">Setiap baris data medis adalah kepercayaan. Kami menjaga kerahasiaannya dengan standar keamanan tertinggi.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary-600 shrink-0">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black italic uppercase tracking-tighter mb-2">Dukungan Berkelanjutan</h4>
                    <p className="text-gray-500 italic font-medium leading-relaxed">Kami bukan sekadar jual putus. Kami mendampingi Puskesmas mulai dari instalasi hingga mahir.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline or Achievements */}
      <section className="py-24 container mx-auto px-4 md:px-6 text-center italic font-black uppercase">
        <div className="grid md:grid-cols-4 gap-12">
          {[
            { label: 'Tahun Pengalaman', val: '8+' },
            { label: 'Puskesmas Aktif', val: '400+' },
            { label: 'Tenaga Medis', val: '2,500+' },
            { label: 'Provinsi', val: '24+' }
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-6xl font-black text-primary-600 mb-2 tracking-tighter">{stat.val}</p>
              <p className="text-gray-400 tracking-widest text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
