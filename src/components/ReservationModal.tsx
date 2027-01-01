import React, { useCallback, useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Users,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';
import { formatDateIndonesia, getLocalDateString } from '../utils/date';
import {
  ReservationConfirmationData,
  buildReservationWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

const SEATING_ZONES = [
  {
    id: 'tatami',
    name: 'Sudut Tatami',
    detail: 'Tenang untuk bekerja atau membaca',
  },
  {
    id: 'window',
    name: 'Jendela Sakura',
    detail: 'Cahaya alami menghadap taman',
  },
  {
    id: 'bar',
    name: 'Slow Coffee Bar',
    detail: 'Menyaksikan seduhan manual barista',
  },
  {
    id: 'terrace',
    name: 'Teras Lentera',
    detail: 'Suasana sore semi-terbuka',
  },
];

const TIME_SLOTS = ['09:00', '11:00', '13:30', '15:30', '17:30', '19:30'];

export const ReservationModal: React.FC<ReservationModalProps> = ({
  open,
  onClose,
}) => {
  const today = getLocalDateString();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('15:30');
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState('window');
  const [confirmation, setConfirmation] =
    useState<ReservationConfirmationData | null>(null);

  const { rendered, visible } = useAnimatedPresence(open, 220);

  const resetAndClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!rendered) {
      setConfirmation(null);
    }
  }, [rendered]);

  useEffect(() => {
    if (!open) return;
    const currentLocalToday = getLocalDateString();
    setDate((prev) => (prev < currentLocalToday ? currentLocalToday : prev));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') resetAndClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, resetAndClose]);

  if (!rendered) return null;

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
  };

  const whatsappReservationUrl = confirmation
    ? buildWhatsAppUrl(buildReservationWhatsAppMessage(confirmation))
    : '';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#1C120E]/74 md:bg-[#1C120E]/60 md:backdrop-blur-sm overflow-hidden transition-opacity duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div
        className={`w-full sm:max-w-xl max-h-[92dvh] sm:max-h-[88dvh] rounded-t-3xl sm:rounded-2xl bg-[#FAF6F1] border-t sm:border border-[#E4D6C8] shadow-2xl flex flex-col overflow-hidden transition-[transform,opacity] ${
          visible
            ? 'duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 sm:scale-100 opacity-100'
            : 'duration-200 ease-in translate-y-full sm:translate-y-5 sm:scale-[0.95] opacity-90 sm:opacity-0'
        }`}
      >
        {/* Pinned Header */}
        <div className="shrink-0 px-5 sm:px-6 pt-3 sm:pt-5 pb-4 border-b border-[#E7DACB] bg-[#FAF6F1]">
          <div
            className="sm:hidden w-10 h-1 rounded-full bg-[#D9C8B8] mx-auto mb-2.5"
            aria-hidden="true"
          />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#7B6253]">
                Reservasi Meja · {SITE_CONFIG.japaneseName}
              </p>
              <h3
                id="reservation-modal-title"
                className="font-serif text-xl sm:text-2xl font-bold text-[#2A1D17] mt-0.5"
              >
                {confirmation
                  ? 'Konfirmasi Reservasi'
                  : 'Pesan Sudut Tenang Anda'}
              </h3>
              {!confirmation && (
                <p className="text-xs text-[#5E4A3E] mt-1">
                  Buka setiap hari pukul {SITE_CONFIG.openingHours} di{' '}
                  {SITE_CONFIG.district}.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-[#F3ECE3] text-[#2A1D17] hover:bg-[#2A1D17] hover:text-[#FAF6F1] transition-colors cursor-pointer"
              aria-label="Tutup reservasi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-5 sm:px-6 py-5">
          {confirmation ? (
            <div className="py-3 text-center space-y-5 animate-popup-content">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EBF3E8] text-[#3B6B32] flex items-center justify-center animate-badge-pop">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#7B6253]">
                  Kode Reservasi · {confirmation.code}
                </p>
                <h4 className="font-serif text-2xl font-bold text-[#2A1D17]">
                  Meja Anda Siap Dikonfirmasi
                </h4>
                <p className="text-sm text-[#5E4A3E] max-w-sm mx-auto leading-relaxed">
                  Kami menantikan kehadiran Anda, {confirmation.name}. Kirim
                  detail ini via WhatsApp untuk mengunci meja Anda.
                </p>
              </div>

              <div className="rounded-xl bg-[#F3ECE3] p-4 text-left text-sm space-y-2.5">
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5648] shrink-0">
                    Tanggal &amp; Waktu
                  </span>
                  <span className="font-semibold text-[#2A1D17] tabular-nums text-right">
                    {formatDateIndonesia(confirmation.date)} ·{' '}
                    {confirmation.time} WIB
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5648] shrink-0">Area Duduk</span>
                  <span className="font-semibold text-[#2A1D17] text-right">
                    {confirmation.zoneName}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5648] shrink-0">Jumlah Tamu</span>
                  <span className="font-semibold text-[#2A1D17] tabular-nums">
                    {confirmation.guests} Orang
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <form
              id="sakura-reservation-form"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="min-w-0">
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-medium text-[#4A362C] mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Kenji Santoso"
                    className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17]"
                  />
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="res-phone"
                    className="block text-xs font-medium text-[#4A362C] mb-1.5"
                  >
                    Nomor WhatsApp
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812-3456-7890"
                    className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="min-w-0">
                  <label
                    htmlFor="res-date"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4A362C] mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Tanggal Kunjungan</span>
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={today}
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-w-0 max-w-full appearance-none px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] tabular-nums focus:outline-none focus:border-[#2A1D17]"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="res-guests"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4A362C] mb-1.5"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>Jumlah Tamu</span>
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] focus:outline-none focus:border-[#2A1D17]"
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
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#4A362C] mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Pilih Jam (WIB)</span>
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2.5 text-xs rounded-xl border tabular-nums transition-colors cursor-pointer ${
                        time === slot
                          ? 'bg-[#2A1D17] text-[#FAF6F1] border-[#2A1D17] font-semibold'
                          : 'bg-[#FFFDF9] text-[#4A362C] border-[#E2D4C6] hover:border-[#B89A82]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Seating Area */}
              <div>
                <p className="text-xs font-medium text-[#4A362C] mb-2">
                  Pilihan Suasana Duduk
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SEATING_ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZone(z.id)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer min-w-0 ${
                        zone === z.id
                          ? 'bg-[#2A1D17] text-[#FAF6F1] border-[#2A1D17]'
                          : 'bg-[#FFFDF9] text-[#2A1D17] border-[#E2D4C6] hover:border-[#B89A82]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{z.name}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          zone === z.id ? 'text-[#DFCFC0]' : 'text-[#7B6253]'
                        }`}
                      >
                        {z.detail}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Pinned Footer */}
        <div className="shrink-0 px-5 sm:px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#E7DACB] bg-[#F6EFE7]">
          {confirmation ? (
            <div className="space-y-2.5">
              <a
                href={whatsappReservationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#1F7A4C] hover:bg-[#18623D] text-[#FAF6F1] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konfirmasi via WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 rounded-xl bg-[#2A1D17] hover:bg-[#3F2C23] text-[#FAF6F1] text-sm font-semibold transition-colors cursor-pointer"
              >
                Selesai
              </button>
            </div>
          ) : (
            <button
              type="submit"
              form="sakura-reservation-form"
              className="w-full py-3.5 rounded-xl bg-[#B83B33] hover:bg-[#962E27] text-[#FAF6F1] text-sm font-semibold transition-colors cursor-pointer"
            >
              Konfirmasi Reservasi Meja
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
