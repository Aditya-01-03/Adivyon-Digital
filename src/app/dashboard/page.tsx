import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
const leadsByDay = [
  { day: "Mon", leads: 18 },
  { day: "Tue", leads: 23 },
  { day: "Wed", leads: 27 },
  { day: "Thu", leads: 31 },
  { day: "Fri", leads: 22 },
  { day: "Sat", leads: 16 },
  { day: "Sun", leads: 19 },
];

const campaigns = [
  {
    name: "Search – Core Markets",
    status: "Active",
    budget: "$18,000",
    spent: "$11,400",
    result: "3.8x ROAS",
  },
  {
    name: "Paid Social – Demand Gen",
    status: "Scaling",
    budget: "$12,000",
    spent: "$6,750",
    result: "3.2x ROAS",
  },
  {
    name: "Retargeting – Pipeline",
    status: "Always On",
    budget: "$6,000",
    spent: "$3,100",
    result: "5.1x ROAS",
  },
];

const leads = [
  {
    name: "Alex Thompson",
    contact: "alex@northline.io",
    source: "Paid Search",
    status: "Qualified",
  },
  {
    name: "Jordan Smith",
    contact: "jordan@heliumlabs.co",
    source: "LinkedIn",
    status: "In Review",
  },
  {
    name: "Taylor Lee",
    contact: "t.lee@vectorworks.io",
    source: "Partner Referral",
    status: "Meeting Booked",
  },
];

const updates = [
  {
    title: "Creative testing wave 03 launched",
    time: "Today · 09:20",
    body: "New variants live across paid social with messaging focused on time-to-value and implementation speed.",
  },
  {
    title: "Lead qualification rules updated",
    time: "Yesterday · 17:10",
    body: "Routing and scoring updated to reflect new ICP definition and deal size thresholds.",
  },
  {
    title: "Q2 strategy review scheduled",
    time: "Feb 26 · 14:00",
    body: "Strategy session booked with marketing and sales leadership to align on Q2 growth targets.",
  },
];

const notifications = [
  "New performance report available for February.",
  "Ad spend passed 80% of allocated budget for Search – Core Markets.",
  "3 new high-intent leads generated in the last 24 hours.",
];

export default async function DashboardPage() {
  return (
    <div className="space-y-8">
        {/* Overview */}
        <section>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                Overview
              </h1>
              <p className="mt-1 text-xs text-white/55">
                High-level view of current marketing performance and growth
                signals.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-white/5 p-4 text-xs">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Leads Generated (30D)
              </p>
              <p className="mt-3 text-2xl font-semibold">482</p>
              <p className="mt-1 text-[0.75rem] text-emerald-300">
                +38% vs previous 30 days
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4 text-xs">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Ad Spend (30D)
              </p>
              <p className="mt-3 text-2xl font-semibold">$62.4k</p>
              <p className="mt-1 text-[0.75rem] text-white/65">
                Across search, social, and partnerships
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4 text-xs">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Conversion Rate
              </p>
              <p className="mt-3 text-2xl font-semibold">4.7%</p>
              <p className="mt-1 text-[0.75rem] text-emerald-300">
                +0.9 pts vs previous period
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4 text-xs">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Marketing ROI
              </p>
              <p className="mt-3 text-2xl font-semibold">4.1x</p>
              <p className="mt-1 text-[0.75rem] text-white/65">
                Attributed revenue vs media investment
              </p>
            </div>
          </div>
        </section>

        {/* Performance chart + notifications */}
        <section className="grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="rounded-2xl bg-white/5 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                  Marketing Performance
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Daily qualified leads over the last 7 days
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[0.7rem] font-medium text-emerald-300">
                Stable · Healthy
              </span>
            </div>
            <div className="mt-4 h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={leadsByDay}>
                  <defs>
                    <linearGradient id="leadsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4F7CFF" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#4F7CFF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272f" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#9ca3af" }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#9ca3af" }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#020617",
                      borderRadius: 12,
                      border: "1px solid rgba(148,163,184,0.4)",
                      fontSize: 11,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="#4F7CFF"
                    strokeWidth={2}
                    fill="url(#leadsGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Notifications
              </p>
              <ul className="mt-3 space-y-2 text-xs text-white/70">
                {notifications.map((note) => (
                  <li
                    key={note}
                    className="rounded-xl border border-white/5 bg-white/5 px-3 py-2"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white/5 p-4 text-xs">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Reports
              </p>
              <p className="mt-2 text-[0.85rem] text-white/70">
                Latest monthly performance report is ready to download.
              </p>
              <button className="mt-3 inline-flex items-center justify-center rounded-full bg-white px-4 py-1.5 text-[0.75rem] font-medium text-[#070709]">
                Download report (.pdf)
              </button>
            </div>
          </div>
        </section>

        {/* Campaigns + Leads + Updates */}
        <section className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="space-y-4">
            <div className="rounded-2xl bg-white/5 p-4 text-xs">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                  Campaigns
                </p>
              </div>
              <div className="space-y-2">
                {campaigns.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/5 px-3 py-2"
                  >
                    <div>
                      <p className="text-[0.82rem] font-medium text-white">
                        {c.name}
                      </p>
                      <p className="text-[0.72rem] text-white/55">
                        Budget {c.budget} · Spent {c.spent}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-[0.7rem]">
                      <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-blue-200">
                        {c.status}
                      </span>
                      <span className="text-white/70">{c.result}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 p-4 text-xs">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                  Lead Management
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-white/5 bg-[#020617]">
                <table className="min-w-full border-collapse text-[0.74rem]">
                  <thead className="bg-white/5 text-white/60">
                    <tr>
                      <th className="px-3 py-2 text-left font-medium">Lead</th>
                      <th className="px-3 py-2 text-left font-medium">
                        Contact
                      </th>
                      <th className="px-3 py-2 text-left font-medium">
                        Source
                      </th>
                      <th className="px-3 py-2 text-left font-medium">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr
                        key={lead.contact}
                        className="border-t border-white/5 text-white/80"
                      >
                        <td className="px-3 py-2">{lead.name}</td>
                        <td className="px-3 py-2">{lead.contact}</td>
                        <td className="px-3 py-2">{lead.source}</td>
                        <td className="px-3 py-2">
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[0.7rem] text-emerald-200">
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white/5 p-4 text-xs">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Project Updates
              </p>
            </div>
            <div className="space-y-3">
              {updates.map((update) => (
                <article
                  key={update.title}
                  className="rounded-xl border border-white/5 bg-white/5 p-3"
                >
                  <p className="text-[0.78rem] font-medium text-white">
                    {update.title}
                  </p>
                  <p className="mt-0.5 text-[0.7rem] text-white/45">
                    {update.time}
                  </p>
                  <p className="mt-1 text-[0.76rem] text-white/70">
                    {update.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
    </div>
  );
}

