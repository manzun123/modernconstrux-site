export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-10 lg:flex-row lg:items-start">
        {/* HERO LEFT */}
        <section className="flex-1 space-y-4">
          <p className="text-sm font-semibold tracking-wide text-blue-600">
            CA License #1103813 • San Diego
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Modern Construx
          </h1>
          <p className="text-xl font-medium text-slate-700">
            The Future of Building is Here.
          </p>
          <p className="max-w-xl text-sm sm:text-base text-slate-600">
            Licensed residential & commercial contractor specializing in remodels,
            ADUs, framing, drywall, painting, roofing, electrical, windows, stucco, and
            tenant improvements. Built for homeowners who want clear communication,
            clean work, and real follow-through.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="#quote"
              className="rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
            >
              Request a Quote
            </a>
            <a
              href="#projects"
              className="rounded-md border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              View Our Work
            </a>
          </div>

          {/* QUICK HIGHLIGHTS */}
          <div className="mt-6 grid max-w-xl grid-cols-1 gap-4 text-sm text-slate-700 sm:grid-cols-3">
            <div>
              <p className="font-semibold text-slate-900">Remodels & ADUs</p>
              <p>Full home, kitchens, baths, garage conversions.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Framing • Drywall • Paint</p>
              <p>Core structural and finish trades in-house.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Clear Communication</p>
              <p>Clean scopes, timelines, and expectations.</p>
            </div>
          </div>
        </section>

        {/* HERO RIGHT – BEFORE/AFTER MOCK */}
        <section className="flex-1 space-y-4" id="projects">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Before & After
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200 bg-slate-100 p-3">
              <div className="mb-2 h-40 rounded-md bg-slate-300" />
              <p className="text-xs font-semibold text-slate-600">Before</p>
              <p className="text-sm text-slate-700">
                Dated space, poor lighting, old finishes.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <div className="mb-2 h-40 rounded-md bg-emerald-200" />
              <p className="text-xs font-semibold text-emerald-700">After</p>
              <p className="text-sm text-slate-800">
                Modernized layout, upgraded surfaces, clean lighting, and a fresh finish.
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            These are placeholders. Later you&apos;ll replace them with your real project photos.
          </p>
        </section>
      </div>

      {/* SERVICES SECTION */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl font-semibold text-slate-900">Services</h2>
          <p className="mt-1 text-sm text-slate-600">
            Commercial & residential construction with a focus on efficiency, craftsmanship,
            and transparent scopes.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Full Home Remodels</p>
              <p className="mt-1 text-slate-700">
                Interior reconfigurations, structural changes, and full finish upgrades.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">ADUs & Garage Conversions</p>
              <p className="mt-1 text-slate-700">
                Accessory dwelling units, in-law suites, and income-producing spaces.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Kitchens & Bathrooms</p>
              <p className="mt-1 text-slate-700">
                High-impact spaces with modern layouts, tile, cabinetry, and fixtures.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Framing, Drywall & Painting</p>
              <p className="mt-1 text-slate-700">
                Structural framing, level finishes, and clean interior/exterior paint.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Electrical</p>
              <p className="mt-1 text-slate-700">
                Panel upgrades, rewiring, lighting, EV chargers, and safe, code-compliant installs.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Roofing</p>
              <p className="mt-1 text-slate-700">
                Shingle, torch-down, tile, and full roofing replacements or leak repairs.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Windows</p>
              <p className="mt-1 text-slate-700">
                Energy-efficient windows, sliders, retrofits, and new construction installs.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Stucco</p>
              <p className="mt-1 text-slate-700">
                Patching, full resurfacing, color coats, and moisture-conscious exterior systems.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Commercial Tenant Improvements</p>
              <p className="mt-1 text-slate-700">
                Retail, office, and light commercial build-outs and improvements.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Concrete & Site Work</p>
              <p className="mt-1 text-slate-700">
                Flatwork, foundations, grading, and site prep for residential and small commercial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE FORM SECTION */}
      <section
        id="quote"
        className="border-t border-slate-200 bg-slate-900 text-slate-50"
      >
        <div className="mx-auto max-w-4xl px-4 py-10 space-y-4">
          <h2 className="text-xl font-semibold">Request a Quote</h2>
          <p className="text-sm text-slate-300">
            Tell us a bit about your project. We&apos;ll follow up to review details, photos,
            and next steps.
          </p>

          <form className="grid gap-4 sm:grid-cols-2 text-sm">
            <div className="sm:col-span-1">
              <label className="mb-1 block text-slate-200">Name</label>
              <input
                className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-slate-50 focus:border-blue-400 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="mb-1 block text-slate-200">Email</label>
              <input
                className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-slate-50 focus:border-blue-400 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="mb-1 block text-slate-200">Phone</label>
              <input
                className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-slate-50 focus:border-blue-400 focus:outline-none"
                placeholder="(858) 744-0521"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="mb-1 block text-slate-200">Project Location</label>
              <input
                className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-slate-50 focus:border-blue-400 focus:outline-none"
                placeholder="Neighborhood / City"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-slate-200">Project Description</label>
              <textarea
                className="h-24 w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-slate-50 focus:border-blue-400 focus:outline-none"
                placeholder="Tell us what you're planning – remodel, ADU, kitchen, bath, roof, windows, stucco, etc."
              />
            </div>
            <div className="sm:col-span-2 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                By submitting, you agree to be contacted by Modern Construx about your project.
              </p>
              <button
                type="button"
                className="rounded-md bg-blue-500 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-blue-600"
              >
                Submit
              </button>
            </div>
          </form>

          <div className="pt-4 text-xs text-slate-400">
            <p>Modern Construx • 113 West G St, Suite 408, San Diego, CA 92101</p>
            <p>Phone: (858) 744-0521 • Email: Manuel@ModernConstrux.xyz</p>
          </div>
        </div>
      </section>
    </main>
  );
}
