import { ArrowUpRight, Coffee, Heart, Sparkles } from 'lucide-react'
import { LINKS } from '@/config'

export function SupportSection() {
  return (
    <section
      id="support"
      className="px-4 pt-20 pb-16 sm:px-6 lg:px-8 border-t border-[#ece9e1] bg-gradient-to-b from-[#fbfaf7] via-[#f7f8fa] to-[#f2f6fa]"
    >
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[30px] bg-white p-7 sm:p-11 ring-1 ring-[#dfe6ef] shadow-[0_24px_60px_-28px_rgba(18,27,38,0.14)]">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#f2f6fa] px-3 py-1 text-xs font-medium text-[#2d5885] ring-1 ring-[#dae5f0] mb-4">
                <Coffee className="h-3.5 w-3.5" />
                <span>Indie &amp; Open-Source</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] text-[#121b26]">
                Enjoying a calmer browser?{' '}
                <span className="italic font-normal">Buy me a coffee.</span>
              </h2>

              <p className="mt-3 text-[14.5px] leading-relaxed text-[#566374]">
                Locus is completely free, MIT-licensed, and has zero ads, paywalls, or subscriptions. If it helps you start your day with more clarity, you can support ongoing development directly via Razorpay.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#637184]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#34679a]" />
                  UPI, Cards &amp; Netbanking
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-[#e5484d]" />
                  Even ₹29 helps keep updates coming
                </span>
              </div>
            </div>

            <div className="w-full lg:w-[340px] shrink-0 rounded-2xl bg-[#f7f9fc] p-6 ring-1 ring-[#e2eaf2] flex flex-col justify-between">
              <div>
                <p className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[#637184]">
                  Suggested support
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#121b26] ring-1 ring-[#dde6ef]">
                    ₹29 · Chai
                  </span>
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#121b26] ring-1 ring-[#dde6ef]">
                    ₹49 · Coffee
                  </span>
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#121b26] ring-1 ring-[#dde6ef]">
                    ₹99 · Supporter
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#637184]">
                  Enter any amount you like on the Razorpay checkout page.
                </p>
              </div>

              <a
                href={LINKS.razorpay}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(37,99,235,0.55)] hover:bg-[#1d4ed8] active:scale-[0.99] transition-all"
              >
                <Coffee className="h-4 w-4" />
                <span>Buy Me a Coffee</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <p className="mt-2.5 text-center text-[11px] text-[#6d7b8d]">
                Opens{' '}
                <a
                  href={LINKS.razorpay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#121b26]"
                >
                  razorpay.me/@abinashkaran
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
