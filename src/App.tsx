import { FormEvent, useEffect, useState } from 'react';

interface PortfolioPiece {
  src: string;
  alt: string;
  caption: string;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface BookingFormState {
  name: string;
  email: string;
  phone: string;
  style: string;
  size: string;
  budget: string;
  idea: string;
  preferredDate: string;
  depositMethod: string;
}

const PORTFOLIO_PIECES: PortfolioPiece[] = [
  {
    src: '/images/cross-filigree.jpg',
    alt: 'Black and grey cross with filigree scrollwork tattoo on a forearm',
    caption: 'Black & grey cross with filigree scrollwork, forearm',
  },
  {
    src: '/images/color-portrait.jpg',
    alt: 'Color realism portrait with red accents, upper arm',
    caption: 'Color realism portrait with red accents, upper arm',
  },
  {
    src: '/images/sea-god-sleeve.jpg',
    alt: 'Sea god and sailing ship sleeve, black and grey realism',
    caption: 'Sea god and sailing ship sleeve, black & grey realism',
  },
  {
    src: '/images/headdress-portrait.jpg',
    alt: 'Headdress portrait, black and grey realism, upper arm',
    caption: 'Headdress portrait, black & grey realism, upper arm',
  },
  {
    src: '/images/statue-bust.jpg',
    alt: 'Black and grey statue bust with filigree scrollwork, forearm',
    caption: 'Black & grey statue bust with filigree scrollwork, forearm',
  },
  {
    src: '/images/owl-portrait.jpg',
    alt: 'Black and grey owl and portrait with feathers tattoo on a thigh',
    caption: 'Black & grey owl and portrait with feathers, thigh',
  },
];

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Free chat about your idea, placement and size.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'A custom design drawn for you, refined together.',
  },
  {
    number: '03',
    title: 'Session',
    description: 'Relaxed, hygienic and unhurried.',
  },
  {
    number: '04',
    title: 'Aftercare',
    description: 'Clear healing guidance and a free touch-up check.',
  },
];

const INITIAL_FORM_STATE: BookingFormState = {
  name: '',
  email: '',
  phone: '',
  style: 'Style',
  size: '',
  budget: '',
  idea: '',
  preferredDate: '',
  depositMethod: '',
};

const WEB3FORMS_ACCESS_KEY = 'a5c3044a-6f85-49cb-8a92-5a4d8ef068dc';

export default function App() {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [selectedPiece, setSelectedPiece] = useState<PortfolioPiece | null>(null);

  useEffect(() => {
    if (!selectedPiece) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPiece(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPiece]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fieldPairs: Array<[string, string]> = [
      ['Name', form.name || '-'],
      ['Email', form.email || '-'],
      ['Phone', form.phone || '-'],
      ['Style', form.style || '-'],
      ['Tattoo size', form.size || '-'],
      ['Budget range', form.budget || '-'],
      ['Idea / placement', form.idea || '-'],
      ['Preferred booking date', form.preferredDate || '-'],
      ['Deposit payment method', form.depositMethod || '-'],
    ];

    const payload: Record<string, string> = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New booking request: ${form.name}`,
      from_name: 'Dylan Walker Tattoo website',
      replyto: form.email,
    };

    const lines: string[] = [];
    for (const [label, value] of fieldPairs) {
      payload[label] = value;
      lines.push(`${label}: ${value}`);
    }

    setSubmitting(true);
    setSubmitted(false);
    setStatusMessage(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) {
        throw new Error('Submission failed');
      }

      setSubmitting(false);
      setSubmitted(true);
      setStatusMessage(
        'We’ve received your request and will contact you to confirm your day and arrange the deposit.',
      );
      setForm(INITIAL_FORM_STATE);
    } catch {
      setSubmitting(false);
      setSubmitted(false);
      setStatusMessage(
        'We couldn’t send this automatically. Your email app should open with your details ready to send to dylanwalkertat@gmail.com. If it doesn’t, please email that address or call (228) 343-7493.',
      );
      window.location.href = `mailto:dylanwalkertat@gmail.com?subject=${encodeURIComponent(
        `Booking request: ${form.name || '-'}`,
      )}&body=${encodeURIComponent(
        `${lines.join('\n')}\n\nDeposit required to secure the appointment.`,
      )}`;
    }
  };

  return (
    <div className="min-h-screen bg-studio-bg text-studio-text">
      <header className="sticky studio-safe-sticky-top z-[9] bg-studio-hero text-studio-on-hero flex flex-col items-start min-[701px]:flex-row min-[701px]:items-center justify-between px-5 py-3 gap-3">
        <a
          className="font-sans font-bold text-[15px] leading-none tracking-[0.18em] uppercase no-underline text-inherit"
          href="#home"
        >
          Dylan Walker Tattoo
        </a>
        <nav
          aria-label="Primary navigation"
          className="flex gap-[18px] overflow-x-auto max-w-full font-sans text-[13px] tracking-[0.08em] uppercase"
        >
          <a className="no-underline text-inherit opacity-80 hover:opacity-100 whitespace-nowrap" href="#work">
            Work
          </a>
          <a className="no-underline text-inherit opacity-80 hover:opacity-100 whitespace-nowrap" href="#about">
            About
          </a>
          <a className="no-underline text-inherit opacity-80 hover:opacity-100 whitespace-nowrap" href="#process">
            Process
          </a>
          <a className="no-underline text-inherit opacity-80 hover:opacity-100 whitespace-nowrap" href="#booking">
            Booking
          </a>
          <a className="no-underline text-inherit opacity-80 hover:opacity-100 whitespace-nowrap" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <div
        id="home"
        className="studio-hero-gradient text-studio-on-hero pt-[96px] px-5 pb-[56px] text-center"
      >
        <p className="font-sans text-[12px] tracking-[0.3em] uppercase text-studio-accent mb-4 mt-0">
          Tattoo Studio
        </p>
        <h1 className="font-sans font-bold text-[clamp(30px,6vw,56px)] leading-[1.1] max-w-[18ch] mx-auto mb-4 mt-0">
          Custom tattoos by Dylan Walker.
        </h1>
        <p className="max-w-[52ch] mx-auto mb-7 mt-0 opacity-80">
          Two years of black &amp; grey realism, fine line and cover ups. Biloxi, Mississippi.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <a
            className="inline-block px-[26px] py-[13px] font-sans text-[13px] tracking-[0.12em] uppercase no-underline border border-studio-accent bg-studio-accent text-studio-on-accent"
            href="#booking"
          >
            Book Appointment
          </a>
          <a
            className="inline-block px-[26px] py-[13px] font-sans text-[13px] tracking-[0.12em] uppercase no-underline border border-current bg-transparent text-inherit"
            href="#work"
          >
            View Work
          </a>
        </div>
        <div className="mt-10 font-sans text-[12px] tracking-[0.1em] uppercase opacity-65 flex gap-6 justify-center flex-wrap">
          <span>Biloxi, Mississippi</span>
          <span>Cedar Lake Rd · 39532</span>
          <span>(228) 343-7493</span>
        </div>
      </div>

      <section id="work" className="py-[72px] px-5 max-w-[1080px] mx-auto">
        <p className="font-sans text-[12px] tracking-[0.3em] uppercase text-studio-accent mb-4 mt-0">
          Selected Work
        </p>
        <h2 className="font-sans font-bold text-[clamp(26px,4vw,38px)] leading-[1.2] mt-0 mb-2">
          Recent Tattoo Work
        </h2>
        <p className="text-studio-muted max-w-[56ch] mt-0 mb-8">
          Custom pieces from our studio. Each one designed and tattooed by Dylan Walker.
        </p>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
          {PORTFOLIO_PIECES.map((piece) => (
            <article key={piece.src} className="bg-studio-surface border border-studio-line">
              <button
                type="button"
                onClick={() => setSelectedPiece(piece)}
                className="block w-full p-0 border-0 bg-transparent text-left cursor-pointer"
                aria-label={`View larger image: ${piece.caption}`}
              >
                <div className="aspect-[4/5] studio-photo-placeholder flex items-center justify-center text-studio-muted font-sans text-[12px] tracking-[0.15em] uppercase overflow-hidden">
                  <img
                    src={piece.src}
                    alt={piece.alt}
                    loading="lazy"
                    className="w-full h-full object-cover block"
                  />
                </div>
              </button>
              <p className="m-0 py-3 px-[14px] text-[14px]">{piece.caption}</p>
            </article>
          ))}
        </div>

        <div className="text-center mt-7">
          <a
            className="inline-block px-[26px] py-[13px] font-sans text-[13px] tracking-[0.12em] uppercase no-underline border border-current bg-transparent text-studio-text"
            href="#work"
          >
            View Full Portfolio
          </a>
        </div>
      </section>

      <section id="about" className="py-[72px] px-5 max-w-[1080px] mx-auto">
        <div className="grid grid-cols-1 min-[701px]:grid-cols-[1fr_1.3fr] gap-10 items-center">
          <div className="aspect-[3/4] studio-photo-placeholder flex items-center justify-center text-studio-muted font-sans text-[12px] tracking-[0.15em] uppercase overflow-hidden">
            <img
              src="/images/dylan-walker.jpg"
              alt="Dylan Walker, tattoo artist, in the studio"
              loading="lazy"
              className="w-full h-full object-cover block"
            />
          </div>
          <div>
            <p className="font-sans text-[12px] tracking-[0.3em] uppercase text-studio-accent mb-4 mt-0">
              Meet Your Tattoo Artist
            </p>
            <h2 className="font-sans font-bold text-[clamp(26px,4vw,38px)] leading-[1.2] mt-0 mb-2">
              Dylan Walker
            </h2>
            <p className="font-sans text-[12px] tracking-[0.1em] uppercase mt-0 mb-4 opacity-70">
              Biloxi tattoo artist · 2 years’ experience
            </p>
            <p className="mt-0 mb-4">
              Dylan Walker Tattoo is a quiet, considered, client-first studio in Biloxi, Mississippi. Every piece begins
              with a conversation about the meaning behind the work and the person who will carry it.
            </p>
            <p className="mt-0 mb-6">
              Specializing in black and grey realism, fine line work and cover ups, Dylan brings a meticulous eye for
              detail and respect for the craft to every session.
            </p>
            <a
              className="inline-block px-[26px] py-[13px] font-sans text-[13px] tracking-[0.12em] uppercase no-underline border border-studio-accent bg-studio-accent text-studio-on-accent"
              href="#about"
            >
              Read More
            </a>
          </div>
        </div>
      </section>

      <section id="process" className="py-[72px] px-5 max-w-[1080px] mx-auto">
        <p className="font-sans text-[12px] tracking-[0.3em] uppercase text-studio-accent mb-4 mt-0">
          How It Works
        </p>
        <h2 className="font-sans font-bold text-[clamp(26px,4vw,38px)] leading-[1.2] mt-0 mb-6">
          From idea to ink
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="border-t-2 border-studio-accent pt-3">
              <span className="block font-sans font-bold text-[12px] text-studio-accent tracking-[0.2em]">
                {step.number}
              </span>
              <h3 className="font-sans font-bold my-1 text-[16px]">{step.title}</h3>
              <p className="m-0 text-studio-muted text-[14px]">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="booking" className="py-[72px] px-5 max-w-[1080px] mx-auto">
        <p className="font-sans text-[12px] tracking-[0.3em] uppercase text-studio-accent mb-4 mt-0">
          Start Your Piece
        </p>
        <h2 className="font-sans font-bold text-[clamp(26px,4vw,38px)] leading-[1.2] mt-0 mb-2">
          Ready to begin?
        </h2>
        <p className="text-studio-muted max-w-[56ch] mt-0 mb-8">
          Every tattoo starts with a conversation. Call, message, or send a few details and we’ll get back to you.
        </p>

        <form onSubmit={handleSubmit} className="grid gap-3 max-w-[560px]">
          <input
            type="text"
            placeholder="Your name"
            required
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
          />
          <input
            type="tel"
            placeholder="Phone number"
            required
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
          />
          <select
            aria-label="Tattoo style"
            value={form.style}
            onChange={(e) => setForm((prev) => ({ ...prev, style: e.target.value }))}
            className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
          >
            <option value="Style">Style</option>
            <option value="Black & grey realism">Black &amp; grey realism</option>
            <option value="Fine line">Fine line</option>
            <option value="Cover up">Cover up</option>
            <option value="Custom / not sure">Custom / not sure</option>
          </select>

          <label className="font-sans text-[13px] text-studio-muted grid gap-1.5">
            Tattoo size
            <select
              required
              value={form.size}
              onChange={(e) => setForm((prev) => ({ ...prev, size: e.target.value }))}
              className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
            >
              <option value="">Select a size</option>
              <option value='Small, 2–4" (about $200–$300)'>Small, 2–4&quot; (about $200–$300)</option>
              <option value='Medium, 4–6" / hand size (about $300–$500)'>
                Medium, 4–6&quot; / hand size (about $300–$500)
              </option>
              <option value='Large, 6–9" (about $400–$900)'>Large, 6–9&quot; (about $400–$900)</option>
              <option value="Quarter or half sleeve (about $600–$1,500)">
                Quarter or half sleeve (about $600–$1,500)
              </option>
              <option value="Full sleeve or back piece ($1,500+)">Full sleeve or back piece ($1,500+)</option>
            </select>
          </label>

          <label className="font-sans text-[13px] text-studio-muted grid gap-1.5">
            Your budget range
            <select
              required
              value={form.budget}
              onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
              className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
            >
              <option value="">Select a budget</option>
              <option value="$200–$300">$200–$300</option>
              <option value="$300–$600">$300–$600</option>
              <option value="$600–$1,000">$600–$1,000</option>
              <option value="$1,000–$2,000">$1,000–$2,000</option>
              <option value="$2,000+">$2,000+</option>
            </select>
          </label>

          <p className="m-0 py-3 px-[14px] border-l-[3px] border-studio-accent bg-studio-surface font-sans text-[14px] leading-[1.5]">
            <strong>Priced by the piece.</strong> Minimum tattoo price is $200. Ranges are estimates. Your final quote
            is confirmed at consultation and depends on size, detail and placement.
          </p>

          <textarea
            rows={4}
            placeholder="Tell us your idea, size and placement"
            value={form.idea}
            onChange={(e) => setForm((prev) => ({ ...prev, idea: e.target.value }))}
            className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
          />

          <label className="font-sans text-[13px] text-studio-muted grid gap-1.5">
            What day would you like to book in?
            <input
              type="date"
              required
              value={form.preferredDate}
              onChange={(e) => setForm((prev) => ({ ...prev, preferredDate: e.target.value }))}
              className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
            />
          </label>

          <label className="font-sans text-[13px] text-studio-muted grid gap-1.5">
            What’s your best payment method for the deposit?
            <select
              required
              value={form.depositMethod}
              onChange={(e) => setForm((prev) => ({ ...prev, depositMethod: e.target.value }))}
              className="w-full p-3 bg-studio-surface text-studio-text border border-studio-line font-serif text-[16px]"
            >
              <option value="">Select one</option>
              <option value="Cash App">Cash App</option>
              <option value="Apple Pay">Apple Pay</option>
              <option value="Chime">Chime</option>
            </select>
          </label>

          <p className="m-0 py-3 px-[14px] border-l-[3px] border-studio-accent bg-studio-surface font-sans text-[14px] leading-[1.5]">
            <strong>Deposit required.</strong> A 50% deposit of your tattoo price is strictly required to book your
            appointment. Appointments are not held without one.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="inline-block px-[26px] py-[13px] font-sans text-[13px] tracking-[0.12em] uppercase border border-studio-accent bg-studio-accent text-studio-on-accent cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {submitting
              ? 'Sending…'
              : submitted
                ? 'Request sent, thank you!'
                : 'Request Appointment'}
          </button>

          {statusMessage && (
            <p
              id="mailnote"
              role="status"
              className="m-0 py-3 px-[14px] border-l-[3px] border-studio-accent bg-studio-surface font-sans text-[14px] leading-[1.5]"
            >
              {statusMessage}
            </p>
          )}
        </form>
      </section>

      <section
        id="contact"
        className="bg-studio-hero text-studio-on-hero py-[72px] px-5 text-center"
      >
        <h2 className="font-sans font-bold text-[clamp(26px,4vw,38px)] leading-[1.2] mt-0 mb-2">
          Book a consultation
        </h2>
        <p className="max-w-[56ch] mx-auto mt-0 mb-8 opacity-75">
          Quality work by appointment.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <a
            className="inline-block px-[26px] py-[13px] font-sans text-[13px] tracking-[0.12em] uppercase no-underline border border-studio-accent bg-studio-accent text-studio-on-accent"
            href="tel:+12283437493"
          >
            Call (228) 343-7493
          </a>
          <a
            className="inline-block px-[26px] py-[13px] font-sans text-[13px] tracking-[0.12em] uppercase no-underline border border-current bg-transparent text-inherit"
            href="mailto:dylanwalkertat@gmail.com"
          >
            Email Us
          </a>
        </div>
        <p className="mt-6 mb-0">
          <a
            className="opacity-70 hover:opacity-100 mx-[10px] font-sans text-[13px] text-inherit"
            href="#contact"
          >
            Instagram
          </a>
          <a
            className="opacity-70 hover:opacity-100 mx-[10px] font-sans text-[13px] text-inherit"
            href="#contact"
          >
            Facebook
          </a>
        </p>
      </section>

      <footer className="bg-studio-hero text-studio-on-hero py-12 px-5 font-sans text-[14px] leading-[1.7]">
        <div className="max-w-[1080px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-7">
          <div>
            <strong>Dylan Walker Tattoo</strong>
            <br />
            Tattoo studio in Biloxi, Mississippi. Quality work by appointment.
          </div>
          <div>
            <h4 className="mt-0 mb-2 text-[12px] tracking-[0.2em] uppercase text-studio-accent">
              Navigate
            </h4>
            <a className="block no-underline opacity-80 hover:opacity-100 text-inherit" href="#work">
              Portfolio
            </a>
            <a className="block no-underline opacity-80 hover:opacity-100 text-inherit" href="#about">
              About Dylan Walker
            </a>
            <a className="block no-underline opacity-80 hover:opacity-100 text-inherit" href="#booking">
              Booking
            </a>
            <a className="block no-underline opacity-80 hover:opacity-100 text-inherit" href="#contact">
              Contact
            </a>
          </div>
          <div>
            <h4 className="mt-0 mb-2 text-[12px] tracking-[0.2em] uppercase text-studio-accent">
              Studio
            </h4>
            Cedar Lake Rd
            <br />
            Biloxi, MS 39532
            <br />
            <a
              className="block no-underline opacity-80 hover:opacity-100 text-inherit"
              href="tel:+12283437493"
            >
              (228) 343-7493
            </a>
            <a
              className="block no-underline opacity-80 hover:opacity-100 text-inherit"
              href="mailto:dylanwalkertat@gmail.com"
            >
              dylanwalkertat@gmail.com
            </a>
          </div>
          <div>
            <h4 className="mt-0 mb-2 text-[12px] tracking-[0.2em] uppercase text-studio-accent">
              Follow
            </h4>
            <a className="block no-underline opacity-80 hover:opacity-100 text-inherit" href="#contact">
              Instagram
            </a>
            <a className="block no-underline opacity-80 hover:opacity-100 text-inherit" href="#contact">
              Facebook
            </a>
          </div>
        </div>
      </footer>

      <a
        href="#booking"
        className="fixed left-0 right-0 bottom-0 z-[9] bg-studio-accent text-studio-on-accent text-center pt-[14px] px-4 studio-safe-sticky-bottom font-sans font-bold text-[13px] tracking-[0.14em] uppercase no-underline"
      >
        Book Appointment
      </a>

      {selectedPiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPiece.caption}
          onClick={() => setSelectedPiece(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-5"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="bg-studio-surface text-studio-text border border-studio-line max-w-[540px] w-full overflow-hidden"
          >
            <div className="aspect-[4/5] bg-black">
              <img
                src={selectedPiece.src}
                alt={selectedPiece.alt}
                className="w-full h-full object-cover block"
              />
            </div>
            <div className="flex items-center justify-between gap-4 py-3 px-4">
              <p className="m-0 text-[14px]">{selectedPiece.caption}</p>
              <button
                type="button"
                onClick={() => setSelectedPiece(null)}
                className="font-sans text-[12px] tracking-[0.12em] uppercase border border-studio-line px-3 py-1.5 bg-transparent text-studio-text cursor-pointer shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
