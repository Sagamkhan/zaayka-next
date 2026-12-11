'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const TIME_SLOTS = ['1:00 PM', '2:30 PM', '7:30 PM', '9:00 PM'] as const;
const GUEST_OPTIONS = ['2', '4', '6', '8+'] as const;

interface BookingConfirmation {
  bookingId: string;
  fullName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: string;
  specialRequest: string;
}

export default function TableBooking() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<(typeof TIME_SLOTS)[number]>('7:30 PM');
  const [guests, setGuests] = useState<(typeof GUEST_OPTIONS)[number]>('4');
  const [specialRequest, setSpecialRequest] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const cleanDigits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanDigits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    if (!date) {
      setErrorMsg('Please choose a reservation date.');
      return;
    }

    setErrorMsg(null);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmation({
      bookingId: `#ZYK-${randomCode}`,
      fullName: trimmedName,
      phone: phone.trim(),
      date,
      timeSlot,
      guests,
      specialRequest: specialRequest.trim() || 'None',
    });
  };

  const whatsappConfirmUrl = confirmation
    ? `https://wa.me/?text=${encodeURIComponent(
        [
          `Namaste ZAAYKA! Confirming my table reservation (${confirmation.bookingId}):`,
          `• Guest: ${confirmation.fullName}`,
          `• Phone: ${confirmation.phone}`,
          `• Date: ${confirmation.date}`,
          `• Time: ${confirmation.timeSlot}`,
          `• Guests: ${confirmation.guests}`,
          `• Request: ${confirmation.specialRequest}`,
        ].join('\n')
      )}`
    : '#book-a-table';

  return (
    <section
      id="book-a-table"
      aria-label="Reserve Your Royal Table"
      className="w-full bg-cream py-16 sm:py-20"
    >
      <span id="booking" className="block scroll-mt-24" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-2.5 mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron/30 bg-saffron-soft/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-maroon">
            <CalendarCheck className="h-3.5 w-3.5 text-saffron" />
            <span>{isHi ? 'टेबल बुकिंग' : 'Table Reservations'}</span>
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-maroon sm:text-4xl">
            {isHi ? 'अपनी शाही टेबल बुक करें' : 'Reserve Your Royal Table'}
          </h2>
          <p className="text-sm text-charcoal/80 sm:text-base">
            {isHi
              ? 'गर्मा-गरम तवा रोटियों, खुशबूदार दम बिरयानी और शाही आतिथ्य का आनंद लें।'
              : 'Enjoy warm hospitality, fresh-off-the-tawa breads, and aromatic dum biryanis at your reserved table.'}
          </p>
        </div>

        {/* 2-Column Split Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="grid grid-cols-1 overflow-hidden rounded-3xl border border-maroon/15 bg-white shadow-xl lg:grid-cols-12"
        >
          {/* Left Panel: Deep Royal Maroon */}
          <div
            className="flex flex-col justify-between bg-maroon p-7 sm:p-10 text-cream lg:col-span-5"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(217,119,6,0.22), transparent 55%)',
            }}
          >
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-light">
                  The Zaayka Experience
                </span>
                <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">
                  Dine Like Royalty
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-cream/85">
                  Whether it is an intimate family dinner, a festive celebration, or a
                  curated tasting thali, our kitchen prepares every course fresh to order.
                </p>
              </div>

              <div className="space-y-4 border-t border-cream/15 pt-5 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-saffron-light" />
                  <div>
                    <p className="font-bold text-white">Restaurant Timings</p>
                    <p className="text-cream/80">Lunch: 12:00 PM – 3:30 PM</p>
                    <p className="text-cream/80">Dinner: 6:30 PM – 11:30 PM (Daily)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-saffron-light" />
                  <div>
                    <p className="font-bold text-white">Special Occasion Dining</p>
                    <p className="text-cream/80">
                      Complimentary saffron dessert plating for birthdays &amp; anniversaries on request.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-saffron-light" />
                  <div>
                    <p className="font-bold text-white">Direct Desk</p>
                    <p className="text-cream/80">+91 98765 43210 • help@zaayka.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-saffron-light" />
                  <div>
                    <p className="font-bold text-white">Zaayka Flagship Kitchen</p>
                    <p className="text-cream/80">Connaught Courtyard, New Delhi • zaayka.in</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-saffron/35 bg-black/20 p-3.5 text-xs text-cream/90">
              Instant confirmation ticket generated immediately upon submission.
            </div>
          </div>

          {/* Right Panel: Crisp White Interactive Booking Form / Ticket */}
          <div className="p-6 sm:p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              {confirmation ? (
                <motion.div
                  key="booking-ticket"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col justify-between space-y-6 rounded-2xl border-2 border-dashed border-saffron/60 bg-cream/60 p-6 sm:p-8"
                >
                  <div className="space-y-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <span className="rounded-full bg-maroon px-3.5 py-1 text-xs font-extrabold tracking-wider text-cream">
                        {confirmation.bookingId}
                      </span>
                      <h3 className="mt-3 text-2xl font-extrabold text-maroon">
                        {isHi ? 'टेबल सफलतापूर्वक बुक हो गई!' : 'Table Reserved Successfully!'}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-charcoal/75">
                        {isHi
                          ? `हम आपके स्वागत के लिए उत्सुक हैं, ${confirmation.fullName}।`
                          : `We look forward to hosting you, ${confirmation.fullName}.`}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-2xl border border-maroon/10 bg-white p-4 text-xs sm:text-sm">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase text-charcoal/55">
                        {isHi ? 'दिनांक' : 'Date'}
                      </span>
                      <span className="font-bold text-charcoal">{confirmation.date}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase text-charcoal/55">
                        {isHi ? 'समय' : 'Time Slot'}
                      </span>
                      <span className="font-bold text-maroon">{confirmation.timeSlot}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase text-charcoal/55">
                        {isHi ? 'मेहमान' : 'Party Size'}
                      </span>
                      <span className="font-bold text-charcoal">
                        {confirmation.guests} {isHi ? 'मेहमान' : 'Guests'}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase text-charcoal/55">
                        {isHi ? 'विशेष अनुरोध' : 'Special Request'}
                      </span>
                      <span className="font-bold text-charcoal">
                        {confirmation.specialRequest}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>
                        {isHi ? 'व्हाट्सएप पर पुष्टि भेजें' : 'Send Confirmation to WhatsApp'}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="flex w-full min-h-[42px] items-center justify-center rounded-full border border-maroon/20 bg-white px-5 py-2 text-xs font-bold text-maroon hover:bg-cream cursor-pointer"
                    >
                      {isHi ? 'बदलें या नई टेबल बुक करें' : 'Modify / Book Another Table'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-bold text-charcoal"
                      >
                        {isHi ? 'पूरा नाम *' : 'Full Name *'}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isHi ? 'जैसे: आरव शर्मा' : 'e.g., Aarav Sharma'}
                        className="w-full rounded-xl border border-maroon/20 bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-saffron focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-bold text-charcoal"
                      >
                        {isHi ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-maroon/20 bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-saffron focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-1.5 text-xs font-bold text-charcoal"
                      >
                        <Calendar className="h-3.5 w-3.5 text-saffron" />
                        <span>{isHi ? 'बुकिंग की तारीख *' : 'Reservation Date *'}</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-maroon/20 bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-saffron focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-charcoal">
                        <Users className="h-3.5 w-3.5 text-saffron" />
                        <span>{isHi ? 'मेहमानों की संख्या' : 'Number of Guests'}</span>
                      </span>
                      <div className="grid grid-cols-4 gap-2">
                        {GUEST_OPTIONS.map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGuests(g)}
                            className={`min-h-[42px] rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                              guests === g
                                ? 'border-maroon bg-maroon text-cream shadow-sm'
                                : 'border-maroon/20 bg-cream/40 text-charcoal hover:border-saffron'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Time Slot Pills */}
                  <div className="space-y-1.5">
                    <span className="block text-xs font-bold text-charcoal">
                      {isHi ? 'पसंदीदा समय चुनें' : 'Preferred Time Slot'}
                    </span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                            timeSlot === slot
                              ? 'border-saffron bg-saffron text-white shadow-sm'
                              : 'border-maroon/20 bg-cream/40 text-charcoal hover:border-maroon'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special Request */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-request"
                      className="block text-xs font-bold text-charcoal"
                    >
                      {isHi ? 'विशेष अनुरोध (वैकल्पिक)' : 'Special Request (Optional)'}
                    </label>
                    <input
                      id="booking-request"
                      type="text"
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                      placeholder={
                        isHi
                          ? 'जैसे: जन्मदिन, विंडो सीट, जैन भोजन'
                          : 'e.g., Birthday celebration, Window seat, Jain meal preference'
                      }
                      className="w-full rounded-xl border border-maroon/20 bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-saffron focus:bg-white"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full min-h-[50px] items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3.5 text-sm font-bold text-cream shadow-md transition-colors hover:bg-maroon-dark cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4 text-saffron-soft" />
                    <span>
                      {isHi ? 'शाही टेबल बुकिंग कन्फर्म करें' : 'Confirm Royal Table Reservation'}
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
