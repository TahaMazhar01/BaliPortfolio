import { useState } from "react";
import { AnalyticsBento } from "@/components/ui/analytics-bento";

const workloads = ["Automation", "RAG", "Voice"];
const modelScores = [
  { label: "Model A", values: [94, 89, 92, 85, 96, 91] },
  { label: "Model B", values: [88, 95, 86, 94, 90, 93] },
];
const wave = (base: number, phase = 0) =>
  Array.from({ length: 24 }, (_, i) =>
    Math.round(
      base +
        Math.sin(i * 0.45 + phase) * base * 0.35 +
        Math.cos(i * 0.9) * base * 0.15,
    ),
  );

export default function AIDashboard() {
  const [mode, setMode] = useState(0);
  const factor = [1, 0.7, 0.45][mode];
  const runCount = Math.round(12840 * factor);
  return (
    <div className="ai-dashboard">
      <header className="ai-dash-header">
        <div>
          <span className="ai-dash-eyebrow">CONNECTIVO / AI OBSERVABILITY</span>
          <h3>
            Intelligence, in view<span>.</span>
          </h3>
          <p>Monitor model quality, requests and the work your AI gets done.</p>
        </div>
        <div className="ai-dash-controls">
          <span className="ai-sample">SAMPLE DATA · LAST 7 DAYS</span>
          <div role="group" aria-label="AI workload">
            {workloads.map((name, i) => (
              <button
                key={name}
                aria-pressed={mode === i}
                onClick={() => setMode(i)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </header>
      <AnalyticsBento
        currency=""
        credit={false}
        fontFamily="'Space Grotesk', sans-serif"
        monoFamily="'Space Grotesk', sans-serif"
        colors={{
          revenue: ["#ffb46c", "#ee7100"],
          desktop: ["#ffc18a", "#f47706"],
          mobile: ["#5e7989", "#182c3a"],
          radar: "#f47706",
        }}
        revenue={{
          label: "Successful runs",
          value: runCount,
          delta: "+12.4%",
          note: "vs. previous 7 days",
          caption: `${workloads[mode]} · daily completions`,
          series: [1210, 1480, 1390, 1740, 2020, 2350, 2650].map(
            (value, i) => ({
              label: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
              value: Math.round(value * factor),
            }),
          ),
        }}
        sessions={{
          label: "Requests processed",
          value: Math.round(13240 * factor),
          delta: "+8.2%",
          note: "Hourly inference traffic",
          desktop: [wave(180 * factor), wave(140 * factor, 0.4)],
          mobile: [wave(100 * factor, 1), wave(70 * factor, 0.7)],
          labels: {
            desktop: "Completed",
            mobile: "Retrieved",
            prior: "Prior period",
            current: "sample day",
          },
        }}
        categories={{
          title: "Where your AI works",
          groups: [
            { id: "ops", name: "Operations", color: "#ff9c45", ink: "dark" },
            {
              id: "knowledge",
              name: "Knowledge",
              color: "#ffd8b5",
              ink: "dark",
            },
            { id: "support", name: "Support", color: "#253e4a", ink: "light" },
          ],
          periods: [
            {
              label: "Today",
              total: Math.round(1840 * factor),
              delta: "+9%",
              compare: "completed tasks",
            },
            {
              label: "7 days",
              total: runCount,
              delta: "+12%",
              compare: "completed tasks",
            },
            {
              label: "30 days",
              total: Math.round(54210 * factor),
              delta: "+18%",
              compare: "completed tasks",
            },
          ],
          items: [
            { name: "Lead routing", group: "ops", values: [480, 3380, 14300] },
            {
              name: "Document search",
              group: "knowledge",
              values: [420, 2940, 12400],
            },
            {
              name: "Summaries",
              group: "knowledge",
              values: [310, 2130, 9010],
            },
            {
              name: "Support replies",
              group: "support",
              values: [370, 2570, 10900],
            },
            {
              name: "Voice handoffs",
              group: "support",
              values: [260, 1820, 7600],
            },
          ].map((item) => ({
            ...item,
            values: item.values.map((v) => Math.round(v * factor)),
          })),
        }}
        seasonality={{
          title: "Model performance",
          axis: [
            "Quality",
            "Speed",
            "Grounding",
            "Efficiency",
            "Safety",
            "Reliability",
          ],
          years: modelScores.map((model, i) => ({
            ...model,
            stats: [
              {
                label: "Eval pass rate",
                value: i ? 91 : 94,
                delta: "+3 pts",
                note: "score / 100",
              },
              {
                label: "Median latency",
                value: i ? 280 : 320,
                delta: "12% faster",
                note: "milliseconds",
              },
            ],
            rows: [],
          })),
        }}
      />
      <footer className="ai-dash-footer">
        <span>
          <i /> Illustrative dashboard · no live model connection
        </span>
        <a href="/expertise#ai-solutions">Explore our AI capabilities ↗</a>
      </footer>
    </div>
  );
}
