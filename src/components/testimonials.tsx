import { Star } from 'lucide-react';

export function Testimonials() {
  return (
    <section className="bg-slate-100/60 py-16">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-slate-900">Client Experiences</h2>
          <p className="mt-2 text-slate-600">What clients say about their restorative treatments.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card 1 */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 italic leading-relaxed">
                "Helen takes time to understand your needs before starting. The targeted pressure released tension in my shoulders that I’d been carrying for months."
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-900">Verified Client</p>
              <p className="text-xs text-slate-500">Deep Tissue Treatment</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 italic leading-relaxed">
                "An exceptionally relaxing session. The treatment room felt serene and peaceful from the moment I arrived."
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-900">Verified Client</p>
              <p className="text-xs text-slate-500">Swedish Relaxation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}