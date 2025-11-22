const growthStages = [
  {
    title: "Set Foundations (Days 1-7)",
    bullets: [
      "Pick a profitable niche whose audience is motivated by aspiration, transformation, or identity.",
      "Design a 1-photo avatar that reflects the niche: color palette, typography, and bio aligned with the promise.",
      "Define 3 story pillars and 5 recurring segments to create consistent loops (e.g., “Motivation Mondays”, “30-sec hacks”).",
      "Write a 30-day publishing calendar with daily prompts, CTA focus, and audio choices.",
    ],
  },
  {
    title: "Build Proof (Days 8-21)",
    bullets: [
      "Batch-produce 12-15 short-form posts using templates in CapCut/Canva; keep the static image as the hero while animating text overlays.",
      "Add value micro-offers: lead magnet, swipe file, or mini-guide linked in bio via Linktree/Beacons.",
      "Engage daily: answer 10 comments, stitch or duet 2 trending videos, DM 5 micro-creators for collaborations.",
      "Track analytics in a Notion dashboard: hook retention, watch time, profile visits, conversion rate.",
    ],
  },
  {
    title: "Convert & Scale (Days 22-45)",
    bullets: [
      "Launch a low-ticket product ($9-$27) or affiliate offer; integrate with Stripe or Gumroad.",
      "Set up automated welcome DM using Manychat or BHuman to deliver lead magnet and upsell.",
      "Promote weekly live sessions or premiere to deepen community and increase viewer signals.",
      "Reinvest into TikTok Promote ($5-$15/day) for top 3 performing posts to accelerate conversion data.",
    ],
  },
];

const revenueStreams = [
  {
    name: "Digital Products",
    detail:
      "Sell templates, preset packs, or PDF playbooks that extend the value promised by your static avatar.",
    toolkit: ["Gumroad", "Lemon Squeezy", "Stan Store"],
    time: "High margin, launch in week 3",
  },
  {
    name: "Affiliate Bundles",
    detail:
      "Curate 3-5 complementary tools or services; use short redirect links in bio and CTA inside captions.",
    toolkit: ["Rewardful", "Impact", "Amazon Influencer"],
    time: "Passive once links convert",
  },
  {
    name: "Sponsored Loops",
    detail:
      "Pitch brands on thematic mini-series (3-episode arc) where your static image anchors the storyline.",
    toolkit: ["Billow", "TikTok Creator Marketplace", "Upfluence"],
    time: "Negotiate after 10k+ followers & 5% ER",
  },
  {
    name: "Membership",
    detail:
      "Offer behind-the-scenes strategy drops, Canva template access, or private Discord via monthly subscription.",
    toolkit: ["Patreon", "Kajabi", "Circle"],
    time: "Launch after 500 engaged fans",
  },
];

const contentLoops = [
  {
    title: "Authority Carousel",
    description:
      "Use kinetic typography over the static avatar to narrate quick wins, ending with a cliffhanger CTA to save and follow.",
    cadence: "3x per week",
  },
  {
    title: "Transformation Split-Screen",
    description:
      "Show before/after screenshots, testimonials, or numbers with the avatar as a constant anchor to reinforce recognition.",
    cadence: "2x per week",
  },
  {
    title: "Live Reaction Duets",
    description:
      "React to viral clips or questions using the same profile image cropped; leverage trending audio for discoverability.",
    cadence: "1x per week",
  },
  {
    title: "Community Q&A",
    description:
      "Collect questions via Stories/Comments and answer using captions & text overlays while the static picture stays front-and-center.",
    cadence: "2x per week",
  },
];

const automationStack = [
  {
    category: "Content",
    items: [
      { name: "CapCut Web", note: "Animated text templates around your static headshot" },
      { name: "Canva Magic Media", note: "Batch design brand-aligned overlays & thumbnails" },
      { name: "Notion Content OS", note: "Calendar + analytics dashboard template" },
    ],
  },
  {
    category: "Engagement",
    items: [
      { name: "Manychat", note: "Auto-DM keyword replies for lead magnet delivery" },
      { name: "BHuman", note: "Personalized video replies stitched over your static image" },
      { name: "Comment Anchor Script", note: "Pinned CTA to move viewers into your funnel" },
    ],
  },
  {
    category: "Monetization",
    items: [
      { name: "Gumroad + Zapier", note: "Sync buyers into email list & deliver bonuses instantly" },
      { name: "Lemon Squeezy", note: "EU-friendly VAT handling for digital products" },
      { name: "Beehiiv", note: "Upsell newsletter sponsorships once 1k subscribers" },
    ],
  },
];

const weeklyMetrics = [
  { metric: "Follower Velocity", target: "+8-12% WoW", signal: "Hooks + watch time resonating" },
  { metric: "Profile Views → Bio Clicks", target: "≥ 25%", signal: "Avatar + CTA clarity" },
  { metric: "Lead Magnet Opt-in Rate", target: "≥ 40% of bio clicks", signal: "Offer-market fit" },
  { metric: "Low-ticket Conversion", target: "3-5% of leads", signal: "Monetization resonance" },
  { metric: "Engagement Rate", target: "≥ 5% steady", signal: "Community stickiness" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_rgba(2,6,23,0.9))]" />
        <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 md:px-10 lg:px-12">
          <section className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-sky-300">
                TikTok Monetization Blueprint
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
                Turn a one-photo TikTok profile into a revenue engine.
              </h1>
              <p className="max-w-2xl text-lg text-slate-200">
                Your static avatar can become a trust anchor. Use this playbook to design
                a memorable brand, publish magnetic story loops, and build automated
                monetization funnels without showing your face on camera.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-sky-400/10 px-4 py-2 text-sm text-sky-200 ring-1 ring-inset ring-sky-400/40">
                  45-day execution roadmap
                </span>
                <span className="rounded-full bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200 ring-1 ring-inset ring-emerald-400/40">
                  4 monetization play-stacks
                </span>
                <span className="rounded-full bg-violet-400/10 px-4 py-2 text-sm text-violet-200 ring-1 ring-inset ring-violet-400/40">
                  Automation toolkit & KPIs
                </span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl shadow-sky-500/10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-sky-500/30 blur-3xl" />
              <div className="relative space-y-4">
                <h2 className="text-xl font-semibold text-sky-100">
                  Signature Profile Formula
                </h2>
                <ul className="space-y-3 text-sm text-slate-200/90">
                  <li className="flex gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-400" />
                    <span>
                      <strong>Avatar:</strong> Consistent static photo with bold border,
                      gradient overlay, and niche keyword watermark.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span>
                      <strong>Bio:</strong> Outcome + credibility + CTA (“DM ‘GUIDE’ for
                      templates”).
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-violet-400" />
                    <span>
                      <strong>Highlights:</strong> Pin 3 videos that prove authority,
                      story, and offer.
                    </span>
                  </li>
                </ul>
                <p className="text-xs text-slate-400">
                  Keep every visual element orbiting the same image. Repetition builds
                  trust and algorithmic recognition.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-10">
            <header className="space-y-3">
              <h2 className="text-3xl font-semibold text-white">45-day growth runway</h2>
              <p className="max-w-3xl text-base text-slate-300">
                Ship fast in three focused sprints. Each stage stacks proof, authority,
                and conversion leverage—without needing fresh visuals every day.
              </p>
            </header>
            <div className="grid gap-6 lg:grid-cols-3">
              {growthStages.map((stage) => (
                <article
                  key={stage.title}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-800/60 bg-slate-900/40 p-6 shadow-lg shadow-slate-950/40"
                >
                  <h3 className="text-xl font-semibold text-sky-100">{stage.title}</h3>
                  <ul className="space-y-3 text-sm text-slate-200">
                    {stage.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-sky-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-10">
            <header className="space-y-3">
              <h2 className="text-3xl font-semibold text-white">Content loops that print trust</h2>
              <p className="max-w-3xl text-base text-slate-300">
                Rotating creative sprints around the same photo keeps production light while
                giving the algorithm predictable signals.
              </p>
            </header>
            <div className="grid gap-6 md:grid-cols-2">
              {contentLoops.map((loop) => (
                <article
                  key={loop.title}
                  className="rounded-2xl border border-slate-800/60 bg-slate-900/40 p-6 shadow-lg shadow-slate-950/30"
                >
                  <h3 className="text-lg font-semibold text-sky-100">{loop.title}</h3>
                  <p className="mt-3 text-sm text-slate-200">{loop.description}</p>
                  <span className="mt-4 inline-flex rounded-full bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-wide text-emerald-200 ring-1 ring-inset ring-emerald-400/40">
                    {loop.cadence}
                  </span>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-10">
            <header className="space-y-3">
              <h2 className="text-3xl font-semibold text-white">Revenue play-stacks</h2>
              <p className="max-w-3xl text-base text-slate-300">
                Blend 2-3 streams to diversify cash flow. Anchor every CTA in captions,
                pinned comments, and bio so the static avatar becomes synonymous with the offer.
              </p>
            </header>
            <div className="grid gap-6 lg:grid-cols-2">
              {revenueStreams.map((stream) => (
                <article
                  key={stream.name}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-800/60 bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-slate-900/10 p-6 shadow-xl shadow-slate-950/40"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-sky-100">{stream.name}</h3>
                    <p className="mt-2 text-sm text-slate-200">{stream.detail}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-200">
                    {stream.toolkit.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-slate-800/80 px-3 py-1 ring-1 ring-inset ring-slate-700/80"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Deployment: {stream.time}
                  </span>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-10">
            <header className="space-y-3">
              <h2 className="text-3xl font-semibold text-white">Automation flywheel</h2>
              <p className="max-w-3xl text-base text-slate-300">
                Systemize the repetitive work so you can focus on creative direction and
                community building.
              </p>
            </header>
            <div className="grid gap-6 md:grid-cols-3">
              {automationStack.map((stack) => (
                <article
                  key={stack.category}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-800/60 bg-slate-900/50 p-6 shadow-lg shadow-slate-950/30"
                >
                  <h3 className="text-lg font-semibold text-sky-100">{stack.category}</h3>
                  <ul className="space-y-3 text-sm text-slate-200">
                    {stack.items.map((item) => (
                      <li key={item.name} className="space-y-1">
                        <p className="font-medium text-slate-100">{item.name}</p>
                        <p className="text-xs text-slate-400">{item.note}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-10">
            <header className="space-y-3">
              <h2 className="text-3xl font-semibold text-white">Weekly revenue dashboard</h2>
              <p className="max-w-3xl text-base text-slate-300">
                Track lightweight KPIs to catch bottlenecks early. If a metric lags two
                weeks, ship a fresh experiment.
              </p>
            </header>
            <div className="overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/40 shadow-lg shadow-slate-950/30">
              <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
                <thead className="bg-slate-900/80 text-xs uppercase tracking-wide text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Metric</th>
                    <th className="px-6 py-4">Target</th>
                    <th className="px-6 py-4">Why it matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {weeklyMetrics.map((row) => (
                    <tr key={row.metric}>
                      <td className="px-6 py-4 font-medium text-slate-100">{row.metric}</td>
                      <td className="px-6 py-4 text-slate-200/90">{row.target}</td>
                      <td className="px-6 py-4 text-slate-400">{row.signal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800/60 bg-gradient-to-r from-sky-500/20 via-violet-500/10 to-emerald-500/20 p-10 shadow-2xl shadow-slate-950/40">
            <div className="mx-auto flex max-w-4xl flex-col gap-6 text-center">
              <h2 className="text-3xl font-semibold text-white">
                Execute the 7-day momentum challenge
              </h2>
              <ol className="grid gap-4 text-left text-sm text-slate-200 md:grid-cols-2">
                <li className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4">
                  Day 1: Rewrite profile bio + banner, install Link-in-bio stack, pin 3 proof videos.
                </li>
                <li className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4">
                  Day 2: Build hook library (25 hooks) tailored to your avatar promise.
                </li>
                <li className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4">
                  Day 3: Batch record 5 voiceovers, layer with animated captions in CapCut.
                </li>
                <li className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4">
                  Day 4: Launch lead magnet landing page + automate delivery DM.
                </li>
                <li className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4">
                  Day 5: Collaborate: stitch or duet with 3 niche creators, offer value in DMs.
                </li>
                <li className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4">
                  Day 6: Run a $10 Promote test on top-performing video; monitor funnel metrics.
                </li>
                <li className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4">
                  Day 7: Publish results recap, invite audience into newsletter or membership waitlist.
                </li>
              </ol>
              <p className="text-sm text-slate-300">
                Apply the insights, iterate weekly, and your single-photo brand becomes a monetized asset.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
