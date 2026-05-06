/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-white">
      <section className="py-20 lg:py-32 container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-20 uppercase">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black text-gray-900 mb-8 italic tracking-tighter leading-none"
          >
            Hubungi <span className="text-primary-600 font-black italic">Tim Ahli</span> Kami.
          </motion.h1>
          <p className="text-xl text-gray-600 italic font-bold leading-relaxed max-w-2xl mx-auto">
            Punya pertanyaan teknis atau ingin proposal penawaran? Hubungi kami kapan saja.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 flex flex-col items-center text-center group hover:bg-primary-600 hover:text-white transition-all cursor-pointer">
            <div className="h-16 w-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-700 group-hover:text-white">
              <Phone size={32} />
            </div>
            <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-4">Telepon</h4>
            <p className="font-bold italic group-hover:text-primary-100">+62 821 1234 5678</p>
            <p className="text-sm text-gray-400 italic font-medium mt-2 group-hover:text-primary-200">Senin - Jumat (08.00 - 17.00)</p>
          </div>

          <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 flex flex-col items-center text-center group hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">
            <div className="h-16 w-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-700 group-hover:text-white">
              <MessageSquare size={32} />
            </div>
            <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-4">WhatsApp</h4>
            <p className="font-bold italic group-hover:text-emerald-100">+62 821 1234 5678</p>
            <p className="text-sm text-gray-400 italic font-medium mt-2 group-hover:text-emerald-200">Respon cepat dalam 2 jam</p>
          </div>

          <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 flex flex-col items-center text-center group hover:bg-primary-900 hover:text-white transition-all cursor-pointer">
            <div className="h-16 w-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary-900 mb-6 group-hover:bg-black group-hover:text-white">
              <Mail size={32} />
            </div>
            <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-4">Email</h4>
            <p className="font-bold italic group-hover:text-primary-200">info@simkespuskesmas.com</p>
            <p className="text-sm text-gray-400 italic font-medium mt-2 group-hover:text-primary-300">Untuk pertanyaan formal & kerjasama</p>
          </div>
        </div>

        {/* Office */}
        <div className="mt-20 bg-gray-50 rounded-[3rem] p-10 md:p-20 overflow-hidden relative border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10 uppercase">
            <div>
              <h3 className="text-3xl font-black mb-8 italic tracking-tighter uppercase">Kantor <span className="text-primary-600 italic">Pusat</span> Kami</h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <MapPin className="text-primary-600 shrink-0" size={24} />
                  <p className="italic font-bold text-gray-600 leading-relaxed">Kawasan Digital Jakarta, Gedung Sehat Lt. 5 <br/>Jakarta Selatan, Indonesia</p>
                </div>
                <div className="flex gap-4 items-start">
                  <Clock className="text-primary-600 shrink-0" size={24} />
                  <p className="italic font-bold text-gray-600 leading-relaxed">Senin - Jumat: 09:00 - 18:00 <br/>Sabtu - Minggu: Tutup</p>
                </div>
              </div>
            </div>
            <div className="h-64 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24152504936!2d106.7891866380625!3d-6.2293866504066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b11%3A0x673bc1025539d67!2sJakarta%20Selatan%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1715012345678!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary-100 rounded-full blur-3xl opacity-20 -z-0"></div>
        </div>
      </section>
    </div>
  );
}
