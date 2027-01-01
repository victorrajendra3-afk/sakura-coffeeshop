import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  RotateCcw,
  Users,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { HERO_BACKDROP_IMAGE } from '../../data/menuData';
import { formatDateIndonesia, getLocalDateString } from '../../utils/date';
import {
  ReservationConfirmationData,
  buildReservationWhatsAppMessage,
  buildWhatsAppUrl,
} from '../../utils/whatsapp';

const SEATING_ZONES = [
  {
    id: 'tatami',
    name: 'Sudut Tatami',
    detail: 'Tenang untuk kerja & baca',
  },
  {
    id: 'window',
    name: 'Jendela Sakura',
    detail: 'Cahaya alami ke taman',
  },
  {
    id: 'bar',
    name: 'Slow Coffee Bar',
    detail: 'Dekat meja seduh barista',
  },
  {
    id: 'terrace',
    name: 'Teras Lentera',
    detail: 'Sore hangat semi-terbuka',
  },
];

const TIME_SLOTS = ['09:00', '11:00', '13:30', '15:30', '17:30', '19:30'];

export const MobileReserveView: React.FC = () => {
  const today = getLocalDateString();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('15:30');
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState('window');
  const [confirmation, setConfirmation] =
    useState<ReservationConfirmationData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const zoneObj =
      SEATING_ZONES.find((z) => z.id === zone) ?? SEATING_ZONES[0];
    setConfirmation({
      code: `WA-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      zoneName: zoneObj.name,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = confirmation
    ? buildWhatsAppUrl(buildReservationWhatsAppMessage(confirmation))
    : '';

  return (
    <div className="px-4 pt-4 pb-6 space-y-5">
      {/* Dedicated Concierge Atmospheric Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#2A1D17] text-[#FAF6F1] p-5">
        <img
          src={HERO_BACKDROP_IMAGE}
          alt=""
          decoding="async"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#221611]/95 via-[#221611]/82 to-[#221611]/55"
          aria-hidden="true"
        />
        <div className="relative z-10 space-y-1.5">
          <p className="text-[11px] font-medium text-[#F2B5C4]">
            お席のご予約 · Reservasi Meja
          </p>
          <h1 className="font-serif text-2xl font-bold leading-snug">
            Pesan Sudut Tenang Anda
          </h1>
          <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#E2D4C6]">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#F2B5C4]" />
              {SITE_CONFIG.openingHours}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#F2B5C4]" />
              {SITE_CONFIG.district}
            </span>
          </div>
        </div>
      </div>

      {confirmation ? (
        /* Japanese Boarding-Pass Style Confirmation Ticket */
        <div className="rounded-2xl bg-[#FFFDF9] border border-[#E4D6C8] p-5 space-y-5 shadow-xs animate-popup-content">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#EBF3E8] text-[#3B6B32] flex items-center justify-center animate-badge-pop">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold text-[#7B6253]">
              Kode Reservasi · {confirmation.code}
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#2A1D17]">
              Meja Siap Dikonfirmasi
            </h2>
            <p className="text-xs text-[#5E4A3E] leading-relaxed">
              Kirim rincian ini ke WhatsApp Sakura Coffee untuk mengunci meja
              pilihan Anda, {confirmation.name}.
            </p>
          </div>

          <div className="rounded-xl bg-[#F3ECE3] p-4 space-y-2.5 text-sm border border-dashed border-[#D7C3B0]">
            <div className="flex justify-between gap-3">
              <span className="text-xs text-[#6E5648] shrink-0">Tanggal</span>
              <span className="text-xs font-semibold text-[#2A1D17] text-right">
                {formatDateIndonesia(confirmation.date)}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-xs text-[#6E5648] shrink-0">Jam</span>
              <span className="text-xs font-semibold text-[#2A1D17] tabular-nums">
                {confirmation.time} WIB
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-xs text-[#6E5648] shrink-0">Area Duduk</span>
              <span className="text-xs font-semibold text-[#2A1D17]">
                {confirmation.zoneName}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-xs text-[#6E5648] shrink-0">Jumlah Tamu</span>
              <span className="text-xs font-semibold text-[#2A1D17] tabular-nums">
                {confirmation.guests} Orang
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#1F7A4C] active:bg-[#18623D] text-[#FAF6F1] text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konfirmasi via WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#F3ECE3] text-[#2A1D17] text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Buat Reservasi Lain</span>
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] p-4 space-y-4"
        >
          {/* Visual 2x2 Seating Zone Picker */}
          <div>
            <p className="text-xs font-semibold text-[#2A1D17] mb-2">
              1. Pilih Suasana Duduk
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SEATING_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setZone(z.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer min-w-0 ${
                    zone === z.id
                      ? 'bg-[#2A1D17] text-[#FAF6F1] border-[#2A1D17]'
                      : 'bg-[#FAF6F1] text-[#2A1D17] border-[#E4D6C8]'
                  }`}
                >
                  <div className="text-xs font-semibold truncate">{z.name}</div>
                  <div
                    className={`text-[10px] mt-0.5 leading-snug ${
                      zone === z.id ? 'text-[#DFCFC0]' : 'text-[#7B6253]'
                    }`}
                  >
                    {z.detail}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date & Guests */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <label
                htmlFor="m-res-date"
                className="flex items-center gap-1 text-xs font-semibold text-[#2A1D17] mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#B83B33]" />
                <span>Tanggal</span>
              </label>
              <input
                id="m-res-date"
                type="date"
                min={today}
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-w-0 max-w-full appearance-none px-3 py-2.5 text-base rounded-xl bg-[#FAF6F1] border border-[#E2D4C6] text-[#2A1D17] tabular-nums focus:outline-none focus:border-[#2A1D17]"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="m-res-guests"
                className="flex items-center gap-1 text-xs font-semibold text-[#2A1D17] mb-1.5"
              >
                <Users className="w-3.5 h-3.5 text-[#B83B33]" />
                <span>Tamu</span>
              </label>
              <select
                id="m-res-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full min-w-0 px-3 py-2.5 text-base rounded-xl bg-[#FAF6F1] border border-[#E2D4C6] text-[#2A1D17] focus:outline-none focus:border-[#2A1D17]"
              >
                {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} Orang
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Time Slots */}
          <div>
            <p className="flex items-center gap-1 text-xs font-semibold text-[#2A1D17] mb-2">
              <Clock className="w-3.5 h-3.5 text-[#B83B33]" />
              <span>2. Pilih Jam Kedatangan (WIB)</span>
            </p>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={`py-2.5 text-xs rounded-xl border tabular-nums transition-colors cursor-pointer ${
                    time === slot
                      ? 'bg-[#2A1D17] text-[#FAF6F1] border-[#2A1D17] font-semibold'
                      : 'bg-[#FAF6F1] text-[#4A362C] border-[#E2D4C6]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Guest Details */}
          <div className="space-y-3 pt-1">
            <p className="text-xs font-semibold text-[#2A1D17]">
              3. Data Pemesan
            </p>
            <div>
              <label
                htmlFor="m-res-name"
                className="block text-[11px] font-medium text-[#5E4A3E] mb-1"
              >
                Nama Lengkap
              </label>
              <input
                id="m-res-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Kenji Santoso"
                className="w-full min-w-0 px-3.5 py-2.5 text-base rounded-xl bg-[#FAF6F1] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17]"
              />
            </div>
            <div>
              <label
                htmlFor="m-res-phone"
                className="block text-[11px] font-medium text-[#5E4A3E] mb-1"
              >
                Nomor WhatsApp
              </label>
              <input
                id="m-res-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812-3456-7890"
                className="w-full min-w-0 px-3.5 py-2.5 text-base rounded-xl bg-[#FAF6F1] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#B83B33] active:bg-[#962E27] text-[#FAF6F1] text-sm font-semibold transition-colors cursor-pointer"
          >
            Konfirmasi Reservasi Meja
          </button>
        </form>
      )}
    </div>
  );
};
