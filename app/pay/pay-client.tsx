'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Server, Terminal, Cpu, AlertCircle, Search, X } from 'lucide-react';

import { Navbar } from '@/components/navbar';
import { TiltCard } from '@/components/tilt-card';
import { useWideLayout } from '@/hooks/use-wide-layout';
import { useNSM } from '@/lib/nsm';
import payData from '@/data/pay.json';

interface PayNode {
  id: string;
  name: string;
  category: string;
  number: string;
  recipient: string;
  details: string;
  details_id: string;
}

interface LogoAsset {
  src: string;
  alt: string;
}

const PAY_LOGOS: Record<string, LogoAsset[]> = {
  ewallets: [
    { src: '/media/pay/shopeepay.png', alt: 'ShopeePay' },
    { src: '/media/pay/gopay.svg', alt: 'GoPay' },
    { src: '/media/pay/ovo.svg', alt: 'OVO' },
  ],
  bni: [{ src: '/media/pay/bni.svg', alt: 'Bank Negara Indonesia (BNI)' }],
  aladin: [{ src: '/media/pay/aladin.png', alt: 'Bank Aladin Syariah' }],
  krom: [{ src: '/media/pay/krom.png', alt: 'Krom Bank' }],
  jago: [{ src: '/media/pay/jago.svg', alt: 'Bank Jago Syariah' }],
  cimb: [{ src: '/media/pay/cimb.svg', alt: 'Bank CIMB Niaga' }],
  evm: [
    { src: '/media/pay/ethereum.svg', alt: 'Ethereum' },
    { src: '/media/pay/arbitrum.svg', alt: 'Arbitrum' },
    { src: '/media/pay/polygon.svg', alt: 'Polygon' },
  ],
  paypal: [{ src: '/media/pay/paypal.svg', alt: 'PayPal' }],
};

const renderLogos = (id: string) => {
  const logos = PAY_LOGOS[id];
  if (!logos?.length) return null;

  return (
    <div className="flex flex-wrap gap-1.5 items-center justify-end">
      {logos.map((logo) => (
        <div
          key={logo.src}
          className="h-8 px-2 py-1 rounded-sm bg-white/95 border border-white/10 flex items-center justify-center shrink-0 shadow-xs"
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={96}
            height={24}
            unoptimized
            className="h-5 w-auto max-w-[96px] object-contain select-none"
          />
        </div>
      ))}
    </div>
  );
};

export default function PayClient({ locale = 'en' }: { locale?: 'en' | 'id' }) {
  useWideLayout('lg');
  const { isNSM, toggleNSM } = useNSM();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCopy = async (number: string, id: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy account details', err);
    }
  };

  const translations = {
    title: locale === 'id' ? 'Detail Pembayaran' : 'Payment Details',
    subtitle: locale === 'id' ? 'Metode Transfer & Akun' : 'Transfer Methods & Accounts',
    desc: locale === 'id' 
      ? 'Daftar terverifikasi untuk rekening bank dan e-wallet. Pilih salah satu rute pembayaran di bawah ini dan salin nomor akun untuk menyelesaikan transaksi Anda.'
      : 'A verified list of bank accounts and e-wallets. Choose a payment method below and copy the account number to complete your transaction.',
    status: locale === 'id' ? 'Status' : 'Status',
    totalNodes: locale === 'id' ? 'Metode Aktif' : 'Active Methods',
    integrity: locale === 'id' ? 'Keamanan Rute' : 'Route Security',
    limitLabel: locale === 'id' ? 'Kecepatan Transfer' : 'Transfer Speed',
    routingCode: locale === 'id' ? 'NOMOR AKUN' : 'ACCOUNT NUMBER',
    recipientLabel: locale === 'id' ? 'ATAS NAMA' : 'RECIPIENT NAME',
    payloadDesc: locale === 'id' ? 'INFORMASI:' : 'INFORMATION:',
    saved: locale === 'id' ? 'TERSALIN' : 'SAVED',
    copy: locale === 'id' ? 'SALIN' : 'COPY',
    secure: locale === 'id' ? 'Transfer Aman' : 'Secure Transfer',
    active: locale === 'id' ? 'Aktif' : 'Active',
    methodsCount: locale === 'id' ? `${payData.length} Metode` : `${payData.length} Methods`,
    instant: locale === 'id' ? 'Instan' : 'Instant',
    searchPlaceholder: locale === 'id' ? 'cari berdasarkan nama, bank, nomor akun...' : 'search by name, bank, account number...',
    noResultsTitle: locale === 'id' ? 'Tidak Ada Hasil' : 'No Results Found',
    noResultsDesc: locale === 'id' ? 'Metode pembayaran tidak ditemukan. Silakan masukkan kata kunci pencarian lainnya.' : 'No matching payment methods found. Please enter a different keyword.',
    resetSearch: locale === 'id' ? 'Reset Pencarian' : 'Reset Search',
  };

  const filteredNodes = payData.filter((node: PayNode) => {
    const query = searchQuery.toLowerCase();
    return (
      node.name.toLowerCase().includes(query) ||
      node.category.toLowerCase().includes(query) ||
      node.number.toLowerCase().includes(query) ||
      node.recipient.toLowerCase().includes(query) ||
      node.details.toLowerCase().includes(query) ||
      node.details_id.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen relative bg-bg">
      <Navbar isNSM={isNSM} toggleNSM={toggleNSM} />

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-20 relative z-20">

        {/* Hero Title */}
        <div className="relative mb-12 border-b border-border-subtle pb-8">
          <div className="absolute top-0 right-0 font-mono text-[11px] text-text-3 text-right hidden md:block">
            <span>SYS_LOC: /PAY</span><br/>
            <span className="text-accent">STATUS: READY</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-text-0 tracking-tight font-sans mb-4">
            {translations.title} <span className="text-accent underline decoration-accent/20 underline-offset-4">{translations.subtitle}</span>
          </h1>
          <p className="text-[13px] leading-relaxed text-text-3 max-w-[600px] font-light">
            {translations.desc}
          </p>
        </div>

        {/* Telemetry Status Bar */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: translations.status, value: translations.active, icon: Server, color: 'text-green-400' },
            { label: translations.totalNodes, value: translations.methodsCount, icon: Cpu, color: 'text-accent' },
            { label: translations.integrity, value: translations.secure, icon: Terminal, color: 'text-accent' },
            { label: translations.limitLabel, value: translations.instant, icon: AlertCircle, color: 'text-accent' }
          ].map((stat, i) => (
            <div key={i} className="border border-border-subtle bg-bg-1/40 p-4 font-mono rounded-sm select-none relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                <stat.icon size={48} />
              </div>
              <span className="text-[11px] uppercase tracking-widest text-text-3 block mb-1">{stat.label}</span>
              <div className="flex items-center gap-2">
                <stat.icon size={12} className={stat.color} />
                <span className="text-[12px] font-bold text-text-0">{stat.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Search Controller */}
        <div className="relative z-10 border border-border-subtle bg-bg-1/25 p-4 rounded-sm mb-10">
          <div className="relative w-full">
            <div className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-accent/60 flex items-center gap-1.5 font-mono text-[11px] pointer-events-none select-none">
              <Search size={14} className="text-accent shrink-0" />
              <span className="opacity-60 hidden sm:inline">SEARCH &gt;</span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={translations.searchPlaceholder}
              className="w-full pl-10 sm:pl-28 pr-10 py-3 bg-bg-1 border border-border-subtle focus:border-accent text-text-1 font-mono text-[12px] rounded-sm outline-none transition-all placeholder:text-zinc-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 text-text-3 hover:text-accent p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center transition-colors cursor-pointer"
                title="Clear Search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Listings Grid */}
        <div className="relative z-10">
          <AnimatePresence mode="popLayout">
            {filteredNodes.length > 0 ? (
              <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredNodes.map((node: PayNode) => {

                  const isCopied = copiedId === node.id;
                  return (
                    <TiltCard key={node.id}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="h-full border border-border-subtle bg-bg-1/45 p-6 relative overflow-hidden group hover:border-accent/40 transition-colors flex flex-col justify-between"
                      >
                        {/* Background Cyber Grid Accent */}
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-all duration-500 scale-90 group-hover:scale-100 pointer-events-none">
                          {renderLogos(node.id)}
                        </div>

                        <div>
                          {/* Header metadata */}
                          <div className="flex justify-between items-start gap-4 mb-4">
                            <div>
                              <span className="font-mono text-[11px] text-accent uppercase tracking-widest block mb-1">
                                {node.category}
                              </span>
                              <h2 className="text-base font-bold text-text-0 tracking-wide font-sans flex items-center gap-2">
                                {node.name}
                                <span className="inline-block rounded-full h-1.5 w-1.5 bg-emerald-500" />
                              </h2>
                            </div>
                            <div className="p-1 shrink-0">
                              {renderLogos(node.id)}
                            </div>
                          </div>

                          {/* Description */}
                          <p className="font-mono text-xs leading-relaxed text-text-2 bg-bg/60 border border-border-subtle p-3 mb-6 relative overflow-hidden">
                            <span className="text-accent/60 block text-[11px] mb-1 font-bold uppercase tracking-wider">// {translations.payloadDesc}</span>
                            {locale === 'id' ? node.details_id : node.details}
                          </p>
                        </div>

                        {/* Recipient Details & Copy actions */}
                        <div className="space-y-3 pt-2 relative z-10 border-t border-border-subtle/50">
                          <div className="flex justify-between items-center text-[11px] font-mono gap-1">
                            <span className="text-text-3">{translations.recipientLabel}:</span>
                            <span className="text-text-1 font-bold tracking-wide uppercase">
                              {node.recipient}
                            </span>
                          </div>

                          <div className="flex flex-col gap-2 pt-1">
                            <div className="flex justify-between items-center text-[11px] font-mono">
                              <span className="text-text-3">{translations.routingCode}:</span>
                              <span className="text-text-0 font-bold tracking-widest text-xs select-all">
                                {node.number}
                              </span>
                            </div>

                            {/* Copy Button */}
                            <button
                              onClick={() => handleCopy(node.number, node.id)}
                              className={`py-2 px-3 border font-mono text-[11px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all cursor-pointer select-none rounded-sm w-full ${
                                isCopied
                                  ? 'bg-green-500/10 border-green-500 text-green-400 shadow-[0_0_12px_rgba(34,197,94,0.15)]'
                                  : 'bg-bg border-border hover:border-accent hover:text-accent'
                              }`}
                            >
                              {isCopied ? (
                                <>
                                  <Check size={11} className="shrink-0" />
                                  <span>{translations.saved}</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={11} className="shrink-0 group-hover:scale-110 transition-transform" />
                                  <span>{translations.copy}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </TiltCard>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-red-500/20 bg-red-500/5 p-8 text-center rounded-sm font-mono max-w-lg mx-auto"
              >
                <AlertCircle className="text-red-500 mx-auto mb-4" size={32} />
                <h2 className="text-red-400 text-[12px] uppercase tracking-widest font-bold mb-2">
                  {translations.noResultsTitle}
                </h2>
                <p className="text-text-3 text-xs leading-relaxed mb-4">
                  {translations.noResultsDesc}
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 border border-red-500/30 hover:border-red-500 text-red-400 hover:text-white transition-colors uppercase text-[11px] tracking-widest"
                >
                  {translations.resetSearch}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Security Warning Notice */}
        <div className="relative z-10 border border-yellow-500/20 bg-yellow-500/5 p-4 rounded-sm font-mono text-xs leading-relaxed text-text-3 mt-10 flex gap-3 items-start">
          <AlertCircle className="text-yellow-500 shrink-0" size={16} />
          <div>
            <span className="text-yellow-500 font-bold block mb-1">// IMPORTANT:</span>
            {locale === 'id' 
              ? 'Verifikasi nama penerima sebelum menyelesaikan transfer. Pastikan nama penerima sesuai dengan detail di atas.'
              : 'Please verify the recipient name before completing the transfer. Make sure it matches the account details shown above.'
            }
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="pt-12 pb-24 sm:pb-16 border-t border-border-subtle bg-bg-1/40 px-6 relative z-10 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-mono text-[11px] text-text-3 flex items-center gap-4">
            <span>© 2026 NICHSEDGE</span>
            <span className="opacity-20">|</span>
            <span className="flex items-center gap-1">
              <div className="w-1 h-1 rounded-full bg-accent" /> {locale === 'id' ? 'SISTEM AKTIF' : 'SYSTEM ACTIVE'}
            </span>
          </div>
          <div>
            <a href="#" className="font-mono text-[11px] uppercase tracking-widest text-text-3 hover:text-accent">
              {locale === 'id' ? 'Gulir ke Atas' : 'Scroll to Top'}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
