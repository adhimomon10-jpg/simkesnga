/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Users, FileText, Activity, Package, ClipboardCheck, BarChart3, Database, ShieldCheck, Headphones, Smartphone, Globe, Briefcase } from 'lucide-react';

const allFeatures = [
  {
    title: 'Pendaftaran & Antrean',
    icon: Users,
    desc: 'Sistem pendaftaran yang mendukung antrean online (via WhatsApp/Aplikasi) dan onboard kiosk di lokasi. Alokasi poli yang cerdas.',
    benefits: ['Mengurangi penumpukan antrean', 'Estimasi waktu tunggu real-time', 'Integrasi data pasien lama']
  },
  {
    title: 'Rekam Medis Elektronik (ERM)',
    icon: Activity,
    desc: 'Pencatatan medis digital yang komprehensif mulai dari SOAP, diagnosa ICD-10, hingga tindakan sesuai standar Kemenkes Satu Sehat.',
    benefits: ['Riwayat pasien tersusun rapi', 'Pencarian diagnosa cepat', 'Akses aman terbatas peran']
  },
  {
    title: 'Farmasi & E-Resep',
    icon: Package,
    desc: 'Alur resep digital dari dokter langsung ke apotek. Pengurangan stok otomatis dan manajemen gudang farmasi yang akurat.',
    benefits: ['Eliminasi kesalahan baca resep', 'Stok obat terpantau 24/7', 'Laporan pemakaian obat instan']
  },
  {
    title: 'Laboratorium & Penunjang',
    icon: ClipboardCheck,
    desc: 'Permintaan permeriksaan lab digital dan input hasil yang langsung terhubung ke rekam medis pasien.',
    benefits: ['Hasil lab tidak tertukar', 'Integrasi printer barcode', 'Template laporan lab profesional']
  },
  {
    title: 'Billing & Kasir',
    icon: Briefcase,
    desc: 'Perhitungan tarif otomatis berdasarkan tindakan dan jenis pasien (Umum/BPJS). Pencetakan kwitansi dan laporan pendapatan.',
    benefits: ['Hitungan biaya akurat', 'Mendukung QRIS & Non-tunai', 'Laporan harian kasir otomatis']
  },
  {
    title: 'Integrasi BPJS PCare',
    icon: ShieldCheck,
    desc: 'Koneksi API langsung dengan BPJS PCare untuk klaim dan verifikasi peserta tanpa input manual ulang.',
    benefits: ['Klaim BPJS aman & cepat', 'Verifikasi status peserta instan', 'Satu input untuk dua sistem']
  },
  {
    title: 'Manajemen Inventori',
    icon: Database,
    desc: 'Pantau stok alat kesehatan, BMHP, dan kebutuhan operasional lainnya dengan sistem inventori cerdas.',
    benefits: ['Minimalisir barang expired', 'Opname stok jadi lebih ringan', 'History keluar masuk barang']
  },
  {
    title: 'Pelaporan & Analytics',
    icon: BarChart3,
    desc: 'Hasilkan laporan LB1, LB2, LB3 (Sispus) dan dashboard eksekutif untuk Kepala Puskesmas & Dinkes secara otomatis.',
    benefits: ['Report bulanan selesai 1 menit', 'Analisis demografi penyakit', 'Trend kunjungan pasien']
  },
  {
    title: 'Mobile Access (Android/iOS)',
    icon: Smartphone,
    desc: 'Akses dashboard dan antrean melalui smartphone untuk memudahkan pemantauan oleh manajemen.',
    benefits: ['Cek laporan di mana saja', 'Notifikasi sistem penting', 'Monitoring alur layanan']
  }
];

export default function Features() {
  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="bg-primary-50 py-20 lg:py-28 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center uppercase">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 italic tracking-tight"
          >
            Fitur <span className="text-primary-600 italic font-black">Lengkap</span> & Terintegrasi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 italic max-w-2xl mx-auto"
          >
            Satu sistem untuk seluruh kebutuhan operasional Puskesmas Anda. Dari pendaftaran hingga pelaporan akhir.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 md:px-6 -mt-16 relative z-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allFeatures.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="h-16 w-16 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <feature.icon size={32} />
              </div>
              <h3 className="text-2xl font-black mb-4 italic uppercase tracking-tighter">{feature.title}</h3>
              <p className="text-gray-500 mb-8 italic leading-relaxed text-sm">
                {feature.desc}
              </p>
              <div className="space-y-3">
                {feature.benefits.map((benefit, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm font-bold text-gray-700 italic">
                    <span className="h-2 w-2 rounded-full bg-primary-500"></span>
                    {benefit}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specific Section: Satu Sehat */}
      <section className="py-24 container mx-auto px-4 md:px-6">
        <div className="bg-gray-900 rounded-[3rem] p-8 md:p-20 flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-bold mb-6 uppercase tracking-wider">
              Compliance Standard
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-8 italic tracking-tight leading-tight uppercase">Siap Menuju Satu Sehat <br/><span className="text-emerald-400 font-extrabold italic">Kemenkes RI</span></h2>
            <p className="text-gray-400 text-lg mb-10 italic leading-relaxed">
              SIMKES Puskesmas sudah disiapkan untuk integrasi penuh dengan Platform Satu Sehat Kemenkes, memudahkan pengiriman data rekam medis secara nasional tanpa kendala.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Format FHIR Standard', 'Keamanan Data Enkripsi', 'Interoperabilitas Tinggi', 'Support Diagnosa ICD-10'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white font-bold italic">
                  <Globe className="text-emerald-400" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="rounded-2xl border-4 border-white/10 overflow-hidden shadow-2xl skew-y-3 rotate-3 transition-transform hover:rotate-0 hover:skew-y-0 duration-700">
              <img src="https://images.unsplash.com/photo-1576091160607-278149aa67b0?auto=format&fit=crop&q=80&w=1200" alt="Workflow" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -top-10 -right-10 h-40 w-40 bg-emerald-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-16 italic tracking-tight uppercase">Alur Penggunaan <span className="text-primary-600 font-extrabold italic">Mudah</span></h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Pendaftaran', desc: 'Sistem antrean tertata' },
              { step: '02', title: 'Poli / Dokter', desc: 'Rekam medis instan' },
              { step: '03', title: 'Farmasi', desc: 'Pengambilan obat cepat' },
              { step: '04', title: 'Dashboard', desc: 'Pelaporan slesai otomatis' }
            ].map((s, i) => (
              <div key={i} className="relative">
                <div className="h-20 w-20 rounded-full bg-white shadow-lg mx-auto flex items-center justify-center text-3xl font-black text-primary-600 mb-6 italic">
                  {s.step}
                </div>
                <h4 className="text-xl font-bold italic mb-2 uppercase">{s.title}</h4>
                <p className="text-gray-500 italic text-sm">{s.desc}</p>
                {i < 3 && <div className="hidden lg:block absolute top-10 left-[70%] w-full h-[2px] bg-primary-100 -z-10"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
