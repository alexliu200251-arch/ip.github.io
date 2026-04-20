import React, { useMemo, useState } from 'react';

const navigation = [
  { label: 'Enter', href: '#enter' },
  { label: 'About Dérive', href: '#about' },
  { label: 'A Drifting Trace', href: '#trace' },
  { label: 'Threshold / Access', href: '#threshold' },
  { label: 'The Field', href: '#field' },
  { label: 'Spatial Logic', href: '#spatial-logic' },
  { label: 'Return', href: '#return' },
];

const thresholdSteps = [
  {
    index: '01',
    title: 'Trace received.',
    body: 'A fragment enters the field without needing to justify itself as polished work.',
  },
  {
    index: '02',
    title: 'Under quiet review.',
    body: 'What matters is atmosphere, resonance, and cultural position rather than output, proof, or speed.',
  },
  {
    index: '03',
    title: 'A threshold opens.',
    body: 'When a trace aligns with the edition, access arrives as invitation rather than spectacle.',
  },
  {
    index: '04',
    title: 'Enter the temporary field.',
    body: 'The site becomes spatial, collective, and slower: a place where presence matters more than profile.',
  },
];

const fieldZones = [
  {
    title: 'Sail Threshold',
    body: 'A wind-held beginning where outside velocity starts to loosen and arrival begins as hesitation rather than entry.',
  },
  {
    title: 'Gauze Canopy Chamber',
    body: 'A translucent chamber of softened light and suspended attention where outline, atmosphere, and residue become central.',
  },
  {
    title: 'Mattress Terrain',
    body: 'A low landscape for reclining, listening, drifting, and doing very little without apology.',
  },
  {
    title: 'Tree Resonance Clearing',
    body: 'A darker communal clearing for quiet gathering, return, and low ritual without performance.',
  },
];

const images = {
  hero: 'image_d0d921.jpg',
  about: 'image_d0d945.jpg',
  trace: 'image_d0d9a4.jpg',
  field: 'image_d0d658.jpg',
  logic: 'image_d0d620.jpg',
  return: 'image_d0d980.jpg',
};

export default function DeriveHomepageFinal() {
  const [trace, setTrace] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = useMemo(() => trace.trim().length >= 20, [trace]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
    setTrace('');
    setEmail('');
  };

  return (
    <div className="bg-[#090907] text-[#ece7e1] min-h-screen font-['Inter',sans-serif] selection:bg-neutral-800 selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Inter:wght@400;500;600&display=swap');
        html { scroll-behavior: smooth; }
        .derive-serif { font-family: 'Cormorant Garamond', serif; }
        .derive-sans { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="pointer-events-none fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(178,130,73,0.16),transparent_24%),linear-gradient(to_bottom,rgba(23,18,14,0.45),rgba(9,9,7,0.98))]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:100px_100px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(9,9,7,0.72)] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-4 flex items-center justify-between gap-6">
          <a href="#enter" className="derive-serif text-[1.3rem] tracking-[0.14em] font-semibold text-white">
            DÉRIVE
          </a>
          <nav className="hidden xl:flex items-center gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[10px] uppercase tracking-[0.24em] text-neutral-400 transition-colors duration-500 hover:text-neutral-100"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#trace"
            className="text-[10px] uppercase tracking-[0.24em] text-neutral-300 border border-white/15 rounded-full px-4 py-2 bg-white/[0.03] transition-all duration-500 hover:border-white/25 hover:text-white"
          >
            Leave a trace
          </a>
        </div>
      </header>

      <main className="relative z-10">
        <section id="enter" className="relative min-h-[100svh] overflow-hidden border-b border-white/10">
          <img
            src={images.hero}
            alt="Three figures in white robes approaching the Dérive sanctuary at blue hour."
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,9,7,0.84),rgba(9,9,7,0.38)_36%,rgba(9,9,7,0.18)_62%,rgba(9,9,7,0.72)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#090907] to-transparent" />

          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 pt-32 pb-20 min-h-[100svh] flex items-end">
            <div className="max-w-3xl">
              <div className="mb-6 text-[10px] uppercase tracking-[0.28em] text-neutral-400">Enter / Hero</div>
              <h1 className="derive-serif text-[3.8rem] sm:text-[5.2rem] lg:text-[6.8rem] leading-[0.9] tracking-[-0.04em] text-white">
                Enter a place where pause holds its own weight.
              </h1>
              <p className="mt-6 max-w-2xl text-sm sm:text-base leading-8 text-neutral-300">
                A temporary anti-productivity field for drifting creatives, soft belonging, unfinished traces, and a slower way of arriving.
              </p>
              <p className="derive-serif mt-6 text-[1.55rem] sm:text-[1.9rem] italic leading-[1.3] text-[rgba(236,231,225,0.84)]">
                Not to perform. To become quieter.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center justify-center rounded-full border border-[rgba(236,231,225,0.16)] bg-[rgba(178,130,73,0.08)] px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-white transition-all duration-500 hover:border-[rgba(236,231,225,0.28)] hover:bg-[rgba(178,130,73,0.16)]"
                >
                  Enter Dérive
                </a>
                <a
                  href="#field"
                  className="inline-flex items-center justify-center rounded-full border border-white/12 px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-neutral-300 transition-all duration-500 hover:border-white/24 hover:text-white"
                >
                  See the field
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-white/10 py-24 lg:py-32 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.95fr_1.05fr] gap-14 lg:gap-20 items-start">
            <div>
              <div className="mb-6 text-[10px] uppercase tracking-[0.28em] text-neutral-400">About Dérive</div>
              <h2 className="derive-serif text-[2.8rem] sm:text-[3.8rem] leading-[0.98] tracking-[-0.03em] text-white">
                What Dérive holds.
              </h2>
              <div className="mt-8 space-y-6 text-sm sm:text-base leading-8 text-neutral-300">
                <p>
                  DÉRIVE is a temporary anti-productivity field for drifting creatives who no longer wish to be measured only through output, visibility, and proof.
                </p>
                <p>
                  Between London and Shanghai, the project imagines a softer cultural bridge shaped by traces, crossings, residue, and the refusal to become only one thing.
                </p>
                <p>
                  It treats softness, ambiguity, and pause as valid cultural conditions rather than weaknesses to overcome.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-5 items-start">
              <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.02]">
                <img src={images.about} alt="Collage of London, Shanghai, and sail imagery for Dérive." className="w-full h-full object-cover" />
              </div>
              <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-6">
                <div className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">What we refuse</div>
                <ul className="mt-5 space-y-4 text-sm leading-7 text-neutral-300">
                  <li>Creativity reduced to measurable output.</li>
                  <li>Belonging translated into visibility and performance.</li>
                  <li>Stillness repackaged as aspirational product.</li>
                  <li>Value systems built only through productivity and proof.</li>
                </ul>
                <p className="derive-serif mt-8 text-[1.55rem] italic leading-[1.3] text-[rgba(236,231,225,0.82)]">
                  A drifting relation between London and Shanghai, between route and residue.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="trace" className="border-b border-white/10 bg-[#0d0c0a] py-24 lg:py-32 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-20 items-start">
            <div>
              <div className="mb-6 text-[10px] uppercase tracking-[0.28em] text-neutral-400">A Drifting Trace</div>
              <h2 className="derive-serif text-[2.8rem] sm:text-[3.8rem] leading-[0.98] tracking-[-0.03em] text-white">
                Leave a drifting trace.
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-8 text-neutral-300 max-w-xl">
                A sentence, a fragment, a still image, a residue of becoming. Entry begins with a trace, not a performance.
              </p>
              <div className="mt-8 overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.02]">
                <img src={images.trace} alt="Floating mattress collective as a poetic image of drifting belonging." className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(24,20,16,0.94),rgba(12,10,8,0.98))] p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-7">
                <div>
                  <label htmlFor="trace-input" className="mb-3 block text-[10px] uppercase tracking-[0.28em] text-neutral-400">
                    A fragment from the drift
                  </label>
                  <textarea
                    id="trace-input"
                    value={trace}
                    onChange={(e) => {
                      setTrace(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    rows={5}
                    placeholder="A sound. A note. A still image. A sentence not yet finished."
                    className="w-full resize-none rounded-[1.4rem] border border-white/10 bg-white/[0.03] px-5 py-5 text-sm sm:text-base leading-8 text-neutral-100 outline-none transition-colors duration-500 placeholder:text-neutral-500 focus:border-[rgba(178,130,73,0.4)]"
                  />
                </div>

                <div>
                  <label htmlFor="email-input" className="mb-3 block text-[10px] uppercase tracking-[0.28em] text-neutral-400">
                    If a threshold opens
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-full border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-neutral-100 outline-none transition-colors duration-500 placeholder:text-neutral-500 focus:border-[rgba(178,130,73,0.4)]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                  <p className="max-w-md text-sm leading-7 text-neutral-400">
                    The trace may stay partial. It does not need to prove anything to belong here.
                  </p>
                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="inline-flex items-center justify-center rounded-full border border-white/15 bg-[rgba(178,130,73,0.08)] px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-white transition-all duration-500 hover:border-white/25 hover:bg-[rgba(178,130,73,0.16)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Leave trace
                  </button>
                </div>
              </form>

              <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.02] p-5">
                <div className="text-[10px] uppercase tracking-[0.28em] text-neutral-400">Trace status</div>
                <div className="mt-4 space-y-3">
                  <p className="derive-serif text-[1.45rem] text-white">Trace received.</p>
                  <p className={`derive-serif italic text-[1.28rem] ${submitted ? 'text-[rgba(236,231,225,0.88)]' : 'text-neutral-500'}`}>
                    Under quiet review.
                  </p>
                  <p className="derive-serif text-[1.2rem] text-neutral-500">A threshold opens.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="threshold" className="border-b border-white/10 py-24 lg:py-32 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6 text-[10px] uppercase tracking-[0.28em] text-neutral-400">Threshold / Access</div>
            <h2 className="derive-serif text-[2.8rem] sm:text-[3.7rem] leading-[0.98] tracking-[-0.03em] text-white max-w-2xl">
              Access is slow on purpose.
            </h2>
            <p className="mt-6 text-sm sm:text-base leading-8 text-neutral-300 max-w-2xl">
              The sequence remains visible, but not procedural. Access is structured as recognition, invitation, and entry rather than bureaucracy.
            </p>

            <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-4 gap-5">
              {thresholdSteps.map((step) => (
                <div key={step.index} className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-6">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">{step.index}</div>
                  <h3 className="derive-serif mt-4 text-[1.95rem] leading-none text-white">{step.title}</h3>
                  <p className="mt-4 text-sm leading-8 text-neutral-300">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="field" className="border-b border-white/10 py-24 lg:py-32 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6 text-[10px] uppercase tracking-[0.28em] text-neutral-400">The Field</div>
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:items-end">
              <h2 className="derive-serif text-[2.8rem] sm:text-[3.9rem] leading-[0.98] tracking-[-0.03em] text-white max-w-3xl">
                The sanctuary unfolds as threshold, chamber, terrain, and clearing.
              </h2>
              <p className="text-sm sm:text-base leading-8 text-neutral-300 max-w-2xl">
                What happens here is architectural before it is verbal. The four zones form a sequence of release, suspension, rest, and resonance.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
              <img src={images.field} alt="The Dérive sanctuary within open grassland." className="w-full h-[55vh] md:h-[78vh] object-cover" />
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 border-t border-white/10 pt-12">
              {fieldZones.map((zone) => (
                <div key={zone.title} className="flex flex-col gap-3">
                  <h3 className="text-sm font-medium text-neutral-200">{zone.title}</h3>
                  <p className="text-xs leading-7 text-neutral-400">{zone.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="spatial-logic" className="border-b border-white/10 py-24 lg:py-32 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-7 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02]">
              <img src={images.logic} alt="White clay spatial model for Dérive." className="w-full h-auto object-cover" />
            </div>
            <div className="lg:col-span-5">
              <div className="mb-6 text-[10px] uppercase tracking-[0.28em] text-neutral-400">Spatial Logic</div>
              <h2 className="derive-serif text-[2.8rem] sm:text-[3.7rem] leading-[0.98] tracking-[-0.03em] text-white">
                Intentional design grounding the ethereal.
              </h2>
              <p className="derive-serif mt-5 italic text-[1.3rem] text-[rgba(236,231,225,0.78)]">
                Architecture as sequence, not spectacle.
              </p>
              <div className="mt-8 space-y-6 text-sm sm:text-base leading-8 text-neutral-300">
                <p>
                  Every drape of gauze and every structural curvature is shaped not for efficiency but for emotional resonance.
                </p>
                <p>
                  The path from Sail Threshold to Tree Resonance Clearing maps a reduction of external noise into spatial clarity, making the project legible as design rather than only atmosphere.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="return" className="relative min-h-[80svh] overflow-hidden">
          <img
            src={images.return}
            alt="The Dérive logo glowing across translucent fabric in darkness."
            className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-lighten"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#090907]/82 to-transparent" />
          <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-14 min-h-[80svh] flex flex-col justify-center items-center text-center relative z-10">
            <div className="mb-6 text-[10px] uppercase tracking-[0.28em] text-neutral-500">Return</div>
            <h2 className="derive-serif text-[3.2rem] sm:text-[4.6rem] leading-[0.95] tracking-[0.01em] text-white">
              Return to the field.
            </h2>
            <p className="derive-serif mt-6 italic text-[1.45rem] sm:text-[1.8rem] text-[rgba(236,231,225,0.82)]">
              The field closes, but the residue remains.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#trace"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-white transition-all duration-500 hover:border-white/25 hover:bg-white/[0.05]"
              >
                Leave a drifting trace
              </a>
              <a
                href="#enter"
                className="inline-flex items-center justify-center rounded-full border border-white/12 px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-neutral-300 transition-all duration-500 hover:border-white/24 hover:text-white"
              >
                Enter again
              </a>
            </div>
            <div className="mt-16 text-[10px] uppercase tracking-[0.24em] text-neutral-600">
              DÉRIVE © {new Date().getFullYear()} / Temporary anti-productivity field / London–Shanghai
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
