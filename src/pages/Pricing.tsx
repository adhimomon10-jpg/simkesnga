/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const pricingPlans = [
  {
    name: 'Starter',
    tagline: 'Cocok untuk Klinik Mandiri & Praktek Bidan',
    monthlyPrice: 'Rp 499rb',
    yearlyPrice: 'Rp 4.9jt',
    desc: 'Solusi dasar untuk digitalisasi rekam medis dan pendaftaran simpel.',
    features: ['Rekam Medis Elektronik', 'Pendaftaran & Antrean Dasar', 'Laporan Kunjungan', 'Dukungan Chat', '1 Akun Admin + 2 Poli'],
    notIncluded: ['Integrasi BPJS PCare', 'Manajemen Gudang Farmasi', 'Dashboard Analytics Dinkes'],
    cta: 'Mulai Sekarang',
    featured: false,
  },
  {
    name: 'Professional',
    tagline: 'Pilihan Utama Puskesmas Skala Menengah',
    monthlyPrice: 'Rp 899rb',
    yearlyPrice: 'Rp 8.9jt',
    desc: 'Lengkap dengan integrasi BPJS dan fitur inventori farmasi.',
    features: ['Semua fitur Starter', 'Integrasi BPJS PCare', 'Manajemen Farmasi & Stok', 'Laporan LB1 - LB4 Otomatis', 'Multi-user Tanpa Batas', 'Dukungan Prioritas'],
    notIncluded: ['Custom Kebutuhan Dinas', 'On-premise Server Support'],
    cta: 'Pilih Pro',
    featured: true,
  },
  {
    name: 'Enterprise',
    tagline: 'Didesain Khusus Kebutuhan Dinas Kesehatan',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    desc: 'Solusi khusus untuk pengelolaan banyak pukesmas (Satu Wilayah Dinkes).',
    features: ['Semua fitur Professional', 'Dashboard Agregat Dinkes', 'Integrasi Sistem Satu Sehat', 'Server Dedicated / Lokal', 'Training On-site', 'Service Level Agreement (SLA)'],
    notIncluded: [],
    cta: 'Hubungi Sales',
    featured: false,
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="bg-white py-20 lg:py-28 relative border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 text-center uppercase">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-gray-900 mb-6 italic tracking-tighter"
          >
            Investasi <span className="text-primary-600 font-extrabold italic">Digital</span> Masa Depan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-500 italic max-w-2xl mx-auto mb-12"
          >
            Bersahabat untuk anggaran pemerintah, maksimal untuk pelayanan masyarakat.
          </motion.p>
          
          <div className="flex items-center justify-center gap-4 bg-gray-100 p-1.5 rounded-full w-fit mx-auto">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all italic ${billingCycle === 'monthly' ? 'bg-white shadow text-primary-600' : 'text-gray-500'}`}
            >
              Bulanan
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all italic ${billingCycle === 'yearly' ? 'bg-white shadow text-primary-600' : 'text-gray-500'}`}
            >
              Tahunan <span className="text-[10px] text-green-500 ml-1 font-black">SAVE 15%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="container mx-auto px-4 md:px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col p-8 md:p-12 rounded-[3rem] border transition-all ${plan.featured ? 'border-primary-600 shadow-2xl bg-white scale-105 z-10' : 'border-gray-100 bg-gray-50'}`}
            >
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 translate-y-[-50%] bg-primary-600 text-white px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-widest italic animate-pulse">
                  Paling Populer
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-black mb-2 uppercase italic tracking-tighter">{plan.name}</h3>
                <p className="text-gray-500 text-sm italic font-medium leading-tight mb-6">{plan.tagline}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tighter italic">
                    {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  {plan.monthlyPrice !== 'Custom' && (
                    <span className="text-gray-400 font-bold italic">/{billingCycle === 'monthly' ? 'bln' : 'thn'}</span>
                  )}
                </div>
              </div>

              <div className="space-y-6 flex-grow mb-10">
                <div className="pt-6 border-t border-gray-200">
                  <p className="text-xs font-black text-gray-400 uppercase mb-4 italic tracking-widest">Apa yang Anda dapat:</p>
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="text-primary-600 shrink-0 mt-0.5" size={18} />
                        <span className="text-sm font-bold text-gray-700 italic">{feature}</span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 opacity-40">
                        <X className="text-gray-400 shrink-0 mt-0.5" size={18} />
                        <span className="text-sm font-medium text-gray-500 italic">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                to="/demo"
                className={`w-full py-5 rounded-2xl font-black text-center transition-all uppercase italic tracking-tighter text-lg ${plan.featured ? 'bg-primary-600 text-white shadow-xl shadow-primary-200 hover:bg-primary-700' : 'bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 shadow-sm'}`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Objections / FAQ */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 uppercase">
            <h2 className="text-3xl md:text-5xl font-black mb-6 italic tracking-tighter">Punya <span className="text-primary-600 italic font-extrabold">Pertanyaan?</span></h2>
            <p className="text-gray-500 italic font-medium">Banyak pukesmas memiliki kekhawatiran yang sama. Kami punya jawabannya.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {[
              {
                q: 'Apakah bisa digunakan tanpa internet (Offline)?',
                a: 'Bisa. SIMKES kami mendukung setup Cloud + Local Mirroring, sehingga transaksi data tetap lancar walau internet sedang bermasalah dan akan sinkronisasi saat internet pulih.'
              },
              {
                q: 'Berapa lama waktu implementasi?',
                a: 'Standar implementasi adalah 7-14 hari kerja termasuk migrasi data pasien lama (jika ada) dan training intensif untuk staf pukesmas.'
              },
              {
                q: 'Bagaimana keamanan data pasien?',
                a: 'Kami menggunakan enkripsi standar industri (AES-256) dan server terdaftar di PSE Kominfo serta mengikuti regulasi Satu Sehat Kemenkes.'
              },
              {
                q: 'Apakah ada biaya tambahan integrasi BPJS?',
                a: 'Untuk paket Professional dan Enterprise, integrasi BPJS PCare sudah termasuk dalam biaya berlangganan, tidak ada biaya tambahan per transaksi.'
              }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4 text-primary-600">
                  <HelpCircle size={24} />
                  <h4 className="text-xl font-black italic uppercase tracking-tighter">{faq.q}</h4>
                </div>
                <p className="text-gray-600 italic font-medium leading-relaxed leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Magnet CTA */}
      <section className="py-24 container mx-auto px-4">
        <div className="relative overflow-hidden group">
          <div className="bg-primary-900 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:max-w-xl uppercase">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 italic tracking-tighter">Butuh Penawaran Khusus <br/>untuk <span className="text-primary-400 italic font-extrabold">Dinas Kesehatan?</span></h2>
              <p className="text-primary-200 text-lg italic mb-10 font-bold">Kami menyediakan bundling harga khusus untuk pengelolaan seluruh Puskesmas dalam satu wilayah Kabupaten/Kota.</p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary-900 rounded-2xl font-black transition-all hover:scale-105 italic uppercase">
                Minta Penawaran Proposal <ArrowRight size={20} />
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="h-64 w-64 border-[30px] border-primary-800 rounded-full flex items-center justify-center opacity-30">
                <div className="h-32 w-32 border-[20px] border-primary-700 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
