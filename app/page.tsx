export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI for Local Business
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Reply to Google Maps Reviews<br />
          <span className="text-[#58a6ff]">in Seconds with AI</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          ReviewReply AI analyzes sentiment and generates brand-appropriate responses to your Google Maps reviews — so you never miss a reply again.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Start for $9/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Social proof strip */}
      <section className="flex flex-wrap justify-center gap-8 mb-20 text-center">
        {[
          ["500+", "Businesses"],
          ["50k+", "Reviews Replied"],
          ["4.9★", "Avg Rating"],
        ].map(([stat, label]) => (
          <div key={label}>
            <div className="text-2xl font-bold text-white">{stat}</div>
            <div className="text-[#8b949e] text-sm">{label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className="mb-20 grid sm:grid-cols-3 gap-6">
        {[
          { icon: "🔍", title: "Sentiment Analysis", desc: "Detects tone of each review so responses always match the mood." },
          { icon: "✍️", title: "Brand Voice", desc: "Trained on your business info to sound like you, every time." },
          { icon: "📤", title: "One-Click Publish", desc: "Review AI drafts and publish directly to Google My Business." },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-3">{icon}</div>
            <h3 className="font-semibold text-white mb-1">{title}</h3>
            <p className="text-[#8b949e] text-sm">{desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20 flex justify-center">
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 w-full max-w-sm text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to respond faster</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited AI-generated responses",
              "Google My Business integration",
              "Sentiment analysis on every review",
              "Custom brand voice setup",
              "One-click publish to Google",
              "Email digest of new reviews",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does ReviewReply AI connect to my Google reviews?",
              a: "We use the Google My Business API. After signing up, you'll authorize access in under two minutes and your reviews sync automatically.",
            },
            {
              q: "Will the responses sound like a robot?",
              a: "No. During onboarding you provide your business name, tone, and a few example phrases. The AI uses this to match your brand voice on every reply.",
            },
            {
              q: "Can I edit the AI response before publishing?",
              a: "Absolutely. Every draft appears in your dashboard for review. You can edit, regenerate, or discard before anything goes live on Google.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} ReviewReply AI. All rights reserved.</p>
      </footer>
    </main>
  );
}
