import { useState, useEffect, type FormEvent } from 'react';
import { Phone, MessageCircle, MapPin, Navigation, CheckCircle2, Trash2 } from 'lucide-react';
import {
  MENU_TIERS,
  TOUR_FIRST_OPTION,
  VENUE_INFO,
  buildWhatsAppUrl,
  type SavedInquiry,
} from '../data/venueData';

const STORAGE_KEY = 'grand_empire_inquiries_v1';

const FUNCTION_TYPES = [
  'Walima',
  'Barat',
  'Engagement',
  'Mehndi',
  'Birthday / Dinner',
] as const;

const SLOTS = [
  'Evening (7–10 PM)',
  'Afternoon (1–4 PM)',
  'Visit Only',
] as const;

const MENU_OPTIONS = [
  MENU_TIERS[1].selectValue,
  MENU_TIERS[0].selectValue,
  MENU_TIERS[2].selectValue,
  TOUR_FIRST_OPTION,
];

function getMenuPrice(menuTier: string): number | null {
  const matched = MENU_TIERS.find((t) => t.selectValue === menuTier);
  return matched ? matched.pricePerHead : null;
}

function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface ContactSectionProps {
  selectedMenuTier: string;
  onMenuTierChange: (value: string) => void;
}

export function ContactSection({
  selectedMenuTier,
  onMenuTierChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [functionType, setFunctionType] = useState<string>(FUNCTION_TYPES[0]);
  const [guests, setGuests] = useState<string>('250');
  const [slot, setSlot] = useState<string>(SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [latestInquiry, setLatestInquiry] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() =>
    loadSavedInquiries()
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedInquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedInquiries]);

  const parsedGuests = Number.parseInt(guests, 10);
  const validGuestCount = Number.isFinite(parsedGuests) && parsedGuests >= 50 ? parsedGuests : 0;
  const pricePerHead = getMenuPrice(selectedMenuTier);
  const indicativeTotal =
    pricePerHead !== null && validGuestCount > 0 ? pricePerHead * validGuestCount : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Enter your name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Enter a valid phone number.');
      return;
    }
    if (!Number.isFinite(parsedGuests) || parsedGuests < 50) {
      setErrorMsg('Minimum 50 guests.');
      return;
    }

    setErrorMsg(null);
    const reference = `GEM-${Math.floor(1000 + Math.random() * 9000)}`;
    const inquiry: SavedInquiry = {
      reference,
      fullName: trimmedName,
      phone: phone.trim(),
      functionType,
      menuTier: selectedMenuTier,
      guests: parsedGuests,
      slot,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      estimatedTotal: pricePerHead !== null ? pricePerHead * parsedGuests : null,
    };

    setLatestInquiry(inquiry);
    setSavedInquiries((prev) => [inquiry, ...prev].slice(0, 5));
    setFullName('');
    setPhone('');
    setNotes('');
  };

  const buildInquiryWhatsApp = (inq: SavedInquiry) => {
    const lines = [
      `Assalam-o-Alaikum (Ref: ${inq.reference})`,
      `Name: ${inq.fullName}`,
      `Phone: ${inq.phone}`,
      `Event: ${inq.functionType}`,
      `Menu: ${inq.menuTier}`,
      `Guests: ${inq.guests}`,
      `Slot: ${inq.slot}`,
    ];
    if (inq.notes) lines.push(`Date/Notes: ${inq.notes}`);
    return buildWhatsAppUrl(lines.join('\n'));
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-surface py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-2 border-b border-outline-variant pb-5">
          <div className="flex items-center gap-2.5 text-xs font-bold text-secondary tracking-wide">
            <span className="w-6 h-[1px] bg-secondary" aria-hidden="true" />
            <span>06. Contact</span>
          </div>
          <h2 className="font-headline font-semibold text-[30px] sm:text-[40px] leading-[1.08] text-on-surface">
            Visit or Get a Quote
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Contact & Map */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-[#1c1b18] text-inverse-on-surface rounded-md p-6 sm:p-7 flex flex-col gap-5 shadow-[0_14px_34px_-20px_rgba(28,28,25,0.4)]">
              <div>
                <span className="text-xs font-bold text-champagne-gold tracking-wide">
                  Address
                </span>
                <h3 className="font-headline font-semibold text-[26px] leading-tight text-on-primary mt-1">
                  {VENUE_INFO.name}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.55] text-inverse-on-surface/80 mt-1.5">
                  {VENUE_INFO.address}
                </p>
              </div>

              <div className="border-t border-white/12 pt-5 flex flex-wrap gap-2.5">
                <a
                  href={VENUE_INFO.phoneHref}
                  className="btn-gold flex-1 sm:flex-none !px-5 !py-2.5 font-mono !text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{VENUE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Assalam-o-Alaikum, I want to inquire about Grand Empire Marquee.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp flex-1 sm:flex-none !px-5 !py-2.5"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="border-t border-white/12 pt-4 flex items-center justify-between gap-2 text-sm">
                <span className="text-xs font-bold text-inverse-on-surface/70">
                  Hours
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium text-inverse-on-surface tabular-nums">
                  {VENUE_INFO.visitingHoursFull}
                </span>
              </div>
            </div>

            <div className="bg-[#f4efe6] border border-outline-variant/80 rounded-md p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-[15px] font-bold text-on-surface">
                  Saddar Roundabout (Gol Chakar)
                </span>
              </div>
              <p className="text-sm text-on-surface-variant leading-[1.5]">
                Easy access from Tufail Road, Mall Road, Gulberg, and DHA.
              </p>
              <a
                href={VENUE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full sm:w-fit !py-2.5 !px-5 bg-surface-container-lowest/80"
              >
                <Navigation className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Open Google Maps</span>
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div
            id="contact-form"
            className="scroll-mt-20 lg:col-span-7 bg-surface-container-lowest border border-outline-variant/70 rounded-md p-5 sm:p-7 lg:p-9 flex flex-col gap-5 shadow-[0_14px_38px_-24px_rgba(28,28,25,0.24)]"
          >
            <div className="border-b border-outline-variant/60 pb-4">
              <h3 className="font-headline font-semibold text-[28px] sm:text-[32px] leading-[1.12] text-on-surface">
                Book Visit / Quote
              </h3>
              <p className="text-sm text-on-surface-variant mt-1">
                We confirm open dates and per-head pricing by call or WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-on-surface">Name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Bilal Ahmed"
                  className="rounded border border-outline-variant/90 bg-surface px-3.5 py-2.5 text-base text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-on-surface">Phone</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  className="rounded border border-outline-variant/90 bg-surface px-3.5 py-2.5 font-mono text-base sm:text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-on-surface">Event</span>
                <select
                  value={functionType}
                  onChange={(e) => setFunctionType(e.target.value)}
                  className="rounded border border-outline-variant/90 bg-surface px-3.5 py-2.5 text-base sm:text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {FUNCTION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-on-surface">Menu</span>
                <select
                  id="menu-tier-select"
                  value={selectedMenuTier}
                  onChange={(e) => onMenuTierChange(e.target.value)}
                  className="rounded border border-outline-variant/90 bg-surface px-3.5 py-2.5 text-base sm:text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {MENU_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-on-surface">Guests</span>
                <input
                  type="number"
                  min={50}
                  max={1500}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="rounded border border-outline-variant/90 bg-surface px-3.5 py-2.5 font-mono text-base sm:text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-on-surface">Slot</span>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="rounded border border-outline-variant/90 bg-surface px-3.5 py-2.5 text-base sm:text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="text-xs font-bold text-on-surface">
                  Date &amp; Notes
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Event date or menu notes..."
                  className="rounded border border-outline-variant/90 bg-surface px-3.5 py-2.5 text-base sm:text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-y"
                />
              </label>

              {indicativeTotal !== null && (
                <div className="sm:col-span-2 bg-[#f4efe6] border border-outline-variant/80 rounded px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-on-surface-variant">
                    Est. ({validGuestCount} × {formatPkr(pricePerHead!)})
                  </span>
                  <span className="font-mono text-sm font-semibold text-primary tabular-nums shrink-0">
                    {formatPkr(indicativeTotal)}
                  </span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="sm:col-span-2 rounded border border-error/40 bg-error-container px-3.5 py-2 text-sm text-on-error-container"
                >
                  {errorMsg}
                </div>
              )}

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  className="btn-dark w-full sm:w-auto !px-7 !py-3"
                >
                  Send Inquiry
                </button>
              </div>
            </form>

            {latestInquiry && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-primary/35 bg-[#f4efe6] p-4 flex flex-col gap-3"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-bold text-on-surface">
                      Saved — Ref {latestInquiry.reference}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {latestInquiry.functionType} · {latestInquiry.guests} guests · {latestInquiry.slot}
                    </p>
                  </div>
                </div>
                <a
                  href={buildInquiryWhatsApp(latestInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full sm:w-fit !py-2 !px-4 !text-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
              </div>
            )}

            {savedInquiries.length > 0 && (
              <div className="border-t border-outline-variant/70 pt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-on-surface-variant">
                    Saved ({savedInquiries.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedInquiries([]);
                      setLatestInquiry(null);
                    }}
                    className="inline-flex items-center gap-1 text-xs text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {savedInquiries.map((inq) => (
                    <div
                      key={inq.reference}
                      className="flex items-center justify-between gap-2 text-xs text-on-surface-variant border border-outline-variant/70 rounded px-3 py-2 bg-surface"
                    >
                      <span className="truncate">
                        <strong className="font-mono text-on-surface">{inq.reference}</strong> · {inq.functionType} · {inq.guests}
                      </span>
                      <a
                        href={buildInquiryWhatsApp(inq)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-primary hover:underline shrink-0"
                      >
                        WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
