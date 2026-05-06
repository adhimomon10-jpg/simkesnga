/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Activity, Users, FileText, Database, Package, ClipboardCheck, BarChart3, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const problemPoints = [
  { text: 'Antrean berantakan & tidak tertib', icon: Clock },
  { text: 'Data pasien manual & rawan hilang', icon: FileText },
  { text: 'Laporan bulanan lambat & manual', icon: BarChart3 },
  { text: 'Stok obat tidak akurat & sering habis', icon: Package },
  { text: 'Integrasi BPJS PCare yang sulit', icon: ShieldCheck },
];

const features = [
  {
    title: 'Pendaftaran & Antrean',
    desc: 'Kelola alur pasien dari online maupun onsite dengan sistem antrean terintegrasi.',
    icon: Users,
  },
  {
    title: 'Rekam Medis Elektronik',
    desc: 'Digitalisasi catatan medis pasien sesuai standar Satu Sehat Kemenkes.',
    icon: Activity,
  },
  {
    title: 'Apotek & Inventori',
    desc: 'Manajemen stok obat otomatis, peringatan stok menipis, dan pelaporan obat.',
    icon: Package,
  },
  {
    title: 'Laporan Otomatis',
    desc: 'Hasilkan LB1, LB2, dan laporan lainnya secara instan tanpa rekap manual.',
    icon: FileText,
  },
  {
    title: 'Dashboard Analytics',
    desc: 'Pantau kinerja Puskesmas secara real-time untuk pengambilan keputusan.',
    icon: BarChart3,
  },
  {
    title: 'Multi-User Role',
    desc: 'Akses khusus untuk Dokter, Admin, Perawat, dan Kepala Puskesmas.',
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 lg:pt-20 lg:pb-32 overflow-hidden bg-gradient-to-b from-primary-50/50 to-white">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                </span>
                Ready for Satu Sehat & BPJS PCare
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Digitalisasi Puskesmas Lebih Mudah dengan <span className="text-primary-600">SIMKES Terintegrasi</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                Solusi manajemen kesehatan modern untuk efisiensi layanan, kepatuhan regulasi, dan peningkatan kualitas pelayanan masyarakat.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/demo"
                  className="px-8 py-4 bg-primary-600 text-white rounded-xl font-bold shadow-xl shadow-primary-200 hover:bg-primary-700 hover:translate-y-[-2px] transition-all flex items-center gap-2"
                >
                  Coba Demo Gratis <ArrowRight size={20} />
                </Link>
                <a
                  href="https://wa.me/620000000000"
                  className="px-8 py-4 bg-white border border-gray-200 text-gray-900 rounded-xl font-bold hover:bg-gray-50 hover:translate-y-[-2px] transition-all flex items-center gap-2"
                >
                  Chat WhatsApp
                </a>
              </div>
              
              <div className="mt-12 flex flex-wrap items-center gap-6 grayscale opacity-60">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-primary-600" />
                  <span className="font-bold">Keamanan Data Terjamin</span>
                </div>
                <div className="flex items-center gap-2">
                  <Database className="text-primary-600" />
                  <span className="font-bold">Cloud & Local Storage</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white p-2">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80&w=1200"
                  alt="SIMKES Dashboard Preview"
                  className="rounded-lg w-full aspect-[4/3] object-cover"
                />
              </div>
              {/* Floating Element */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 max-w-[240px]"
              >
                <div className="h-12 w-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Pasien Terlayani</p>
                  <p className="text-xl font-bold">12,400+</p>
                </div>
              </motion.div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-100 rounded-full blur-[100px] opacity-40"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center gap-8 md:gap-12 opacity-50 overflow-hidden">
            <span className="text-2xl font-bold uppercase tracking-widest italic">KEMENKES</span>
            <span className="text-2xl font-bold uppercase tracking-widest italic">BPJS KESEHATAN</span>
            <span className="text-2xl font-bold uppercase tracking-widest italic">DINAS KESEHATAN</span>
            <span className="text-2xl font-bold uppercase tracking-widest italic">SATU SEHAT</span>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 italic tracking-tight">Kesehatan adalah Prioritas, Efisiensi adalah <span className="text-primary-600">Kunci</span></h2>
            <p className="text-lg text-gray-600 italic">Apakah Puskesmas Anda masih menghadapi masalah klasik ini?</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-red-600 italic flex items-center gap-3">
                <span className="h-8 w-1 bg-red-600 rounded-full"></span> Masalah yang Melelahkan
              </h3>
              {problemPoints.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100"
                >
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-red-50 text-red-500 shrink-0">
                    <point.icon size={20} />
                  </div>
                  <span className="text-gray-700 font-medium">{point.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-soft border border-gray-100">
              <h3 className="text-3xl font-bold mb-8 text-primary-600 italic flex items-center gap-3">
                <span className="h-8 w-1 bg-primary-600 rounded-full"></span> Solusi SIMKES Puskesmas
              </h3>
              <p className="text-gray-600 mb-8 italic">
                Kami mendesain SIMKES Puskesmas untuk menjadi asisten digital nomor satu Anda. Mengubah kerumitan menjadi kenyamanan.
              </p>
              <div className="grid gap-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1 italic">Sistem Antrean Cerdas</h4>
                    <p className="text-sm text-gray-500 italic leading-relaxed">Pasien tidak perlu berdesakan. Alur layanan terjadwal dan teratur secara otomatis.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1 italic">E-Rekam Medis (ERM)</h4>
                    <p className="text-sm text-gray-500 italic leading-relaxed">Akses data sejarah pasien dalam hitungan detik. Tanpa kertas, tanpa resiko hilang.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1 italic">Integrasi Satu Sehat & BPJS</h4>
                    <p className="text-sm text-gray-500 italic leading-relaxed">Sinkronisasi data otomatis ke server pusat tanpa perlu input berulang kali.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 italic tracking-tight">Kekuatan Digital di <span className="text-primary-600">Jari Anda</span></h2>
              <p className="text-gray-600 italic">Fitur lengkap yang dirancang khusus untuk alur kerja Puskesmas di Indonesia.</p>
            </div>
            <Link to="/features" className="text-primary-600 font-bold flex items-center gap-1 hover:underline group italic">
              Lihat Semua Fitur <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-primary-100 hover:bg-white hover:shadow-soft transition-all"
              >
                <div className="h-14 w-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 italic">{feature.title}</h3>
                <p className="text-gray-500 italic text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial & Social Proof */}
      <section className="py-24 bg-primary-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 italic italic">Dipercaya oleh <span className="text-primary-400 font-extrabold italic">400+</span> Puskesmas Seluruh Indonesia</h2>
              <p className="text-primary-200 mb-12 italic text-lg leading-relaxed">
                Kami telah membantu menditilisasi ratusan fasilitas kesehatan dari Aceh hingga Papua. Hasil nyata, efisiensi nyata.
              </p>
              <div className="flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-white italic">99.9%</p>
                  <p className="text-primary-300 text-sm italic">Uptime System</p>
                </div>
                <div className="w-px h-12 bg-primary-800"></div>
                <div>
                  <p className="text-3xl font-bold text-white italic">24/7</p>
                  <p className="text-primary-300 text-sm italic">Technical Support</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="glass bg-white/10 p-8 rounded-3xl border-white/10 relative z-10">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[1, 2, 3, 4, 5].map((s) => <span key={s} className="fill-current text-lg">★</span>)}
                </div>
                <p className="text-xl italic mb-8 leading-relaxed">
                  "Semenjak menggunakan SIMKES, rekapitulasi laporan bulanan yang biasanya memakan waktu 3 hari sekarang selesai hanya dengan 1 klik. Dokter jadi punya lebih banyak waktu untuk melayani pasien."
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-gray-200 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1559839734-2b71f153673f?auto=format&fit=crop&q=80&w=200" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold">dr. Ahmad Faisal</p>
                    <p className="text-sm text-primary-300 italic">Kepala Puskesmas Melati</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-primary-500/20 rounded-full blur-[120px]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-primary-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 italic tracking-tight">Siap Transformasi Puskesmas Anda?</h2>
              <p className="text-primary-100 text-lg md:text-xl mb-12 italic max-w-2xl mx-auto leading-relaxed">
                Bergabunglah dengan ratusan pukesmas lainnya yang telah meningkatkan standar layanannya secara digital.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/demo"
                  className="px-10 py-5 bg-white text-primary-600 rounded-2xl font-bold shadow-xl hover:bg-gray-50 hover:scale-105 transition-all text-lg italic"
                >
                  Coba Demo Gratis Sekarang
                </Link>
                <a
                  href="https://wa.me/620000000000"
                  className="px-10 py-5 bg-primary-700 text-white rounded-2xl font-bold border border-primary-500 hover:bg-primary-800 hover:scale-105 transition-all text-lg italic"
                >
                  Konsultasi Lewat WhatsApp
                </a>
              </div>
            </div>
            {/* Shapes */}
            <div className="absolute top-0 right-0 h-full w-full opacity-10 pointer-events-none">
              <div className="absolute top-[-50px] right-[-50px] h-[300px] w-[300px] border-[40px] border-white rounded-full"></div>
              <div className="absolute bottom-[-100px] left-[-100px] h-[400px] w-[400px] border-[60px] border-white rounded-full"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
