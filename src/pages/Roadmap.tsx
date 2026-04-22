import { useEffect, useState } from "react";
import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Hammer, Clock, Rocket, Sparkles, Calendar } from "lucide-react";
import { PartsField } from "@/components/three/PartsField";

type Status = "done" | "progress" | "planned";

interface Item {
  name: string;
  pct: number;
  desc: string;
  status: Status;
  quarter: string;
}

const roadmap: Item[] = [
  { name: "Lua Scripting Engine", pct: 100, desc: "Full Lua 5.4 runtime with engine bridge.", status: "done", quarter: "Q1 2025" },
  { name: "3D Part System", pct: 95, desc: "Composable parts, instances, hierarchy.", status: "done", quarter: "Q1 2025" },
  { name: "Physics Engine", pct: 85, desc: "Rigid bodies, forces, collision.", status: "done", quarter: "Q2 2025" },
  { name: "GUI System", pct: 75, desc: "Frames, labels, buttons, layouts.", status: "done", quarter: "Q2 2025" },
  { name: "Game Creation Tools", pct: 70, desc: "Visual editor & part placement.", status: "progress", quarter: "Q3 2025" },
  { name: "Script Editor", pct: 65, desc: "In-studio Lua editor with syntax & errors.", status: "progress", quarter: "Q3 2025" },
  { name: "Lighting & Atmosphere", pct: 60, desc: "Time of day, fog, ambient lighting.", status: "progress", quarter: "Q4 2025" },
  { name: "Multiplayer Networking", pct: 0, desc: "Real-time multiplayer & replication.", status: "planned", quarter: "Q1 2026" },
  { name: "Game Publishing Platform", pct: 0, desc: "Share games with the world.", status: "planned", quarter: "Q1 2026" },
  { name: "Asset Marketplace", pct: 0, desc: "Free & paid assets from creators.", status: "planned", quarter: "Q2 2026" },
  { name: "Advanced Materials", pct: 0, desc: "PBR materials, textures, shaders.", status: "planned", quarter: "Q2 2026" },
  { name: "Sound & Music System", pct: 0, desc: "Spatial audio, music, sound FX.", status: "planned", quarter: "Q3 2026" },
];

const counts = {
  done: roadmap.filter(r => r.status === "done").length,
  progress: roadmap.filter(r => r.status === "progress").length,
  planned: roadmap.filter(r => r.status === "planned").length,
};
const overall = Math.round(roadmap.reduce((s, r) => s + r.pct, 0) / roadmap.length);

const statusMeta: Record<Status, { label: string; dot: string; ring: string; text: string; icon: any; bar: string }> = {
  done:     { label: "Completed",   dot: "bg-emerald-500", ring: "ring-emerald-500/30", text: "text-emerald-400", icon: CheckCircle2, bar: "from-emerald-500 to-emerald-400" },
  progress: { label: "In Progress", dot: "bg-amber-500",   ring: "ring-amber-500/30",   text: "text-amber-400",   icon: Hammer,        bar: "from-amber-500 to-amber-400" },
  planned:  { label: "Planned",     dot: "bg-sky-500",     ring: "ring-sky-500/30",     text: "text-sky-400",     icon: Clock,         bar: "from-sky-500 to-sky-400" },
};

const StatCard = ({ icon: Icon, value, label, accent }: { icon: any; value: number | string; label: string; accent: string }) => (
  <Card className="relative overflow-hidden p-6 bg-surface-elevated border-border/50 hover:border-primary/40 transition-all group">
    <div className="absolute -top-10 -right-10 w-28 h-28 bg-gradient-glow opacity-0 group-hover:opacity-50 transition-opacity" />
    <div className={`relative w-11 h-11 rounded-lg grid place-items-center mb-4 ${accent}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="relative text-4xl font-extrabold tracking-tight">{value}</div>
    <div className="relative text-xs uppercase tracking-widest text-muted-foreground mt-1">{label}</div>
  </Card>
);

const TimelineItem = ({ item, index }: { item: Item; index: number }) => {
  const meta = statusMeta[item.status];
  const Icon = meta.icon;
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setShown(item.pct), 200 + index * 80);
    return () => clearTimeout(t);
  }, [item.pct, index]);

  return (
    <div className="relative pl-12 md:pl-16 pb-10 group">
      {/* dot */}
      <div className={`absolute left-3 md:left-5 top-2 w-4 h-4 rounded-full ${meta.dot} ring-4 ${meta.ring} shadow-glow-sm`}>
        <div className={`absolute inset-0 rounded-full ${meta.dot} animate-ping opacity-40`} />
      </div>

      <Card className="bg-surface-elevated border-border/50 hover:border-primary/40 hover:shadow-glow-sm transition-all p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5">
            <Icon className={`w-4 h-4 ${meta.text}`} />
            <h3 className="font-semibold text-lg">{item.name}</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Calendar className="w-3 h-3" /> {item.quarter}
            </span>
            <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-background/40 border border-border/50 font-medium ${meta.text}`}>
              {meta.label}
            </span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>

        {item.status !== "planned" ? (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-muted-foreground">progress</span>
              <span className={meta.text}>{item.pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-background/60 overflow-hidden border border-border/40">
              <div
                className={`h-full bg-gradient-to-r ${meta.bar} transition-all duration-1000 ease-out rounded-full`}
                style={{ width: `${shown}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="text-xs font-mono text-muted-foreground flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-primary" /> on the horizon
          </div>
        )}
      </Card>
    </div>
  );
};

const Roadmap = () => {
  const [shownOverall, setShownOverall] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setShownOverall(overall), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-0 opacity-50">
          <PartsField />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background pointer-events-none" />

        <div className="container relative py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium mb-6">
            <Rocket className="w-3.5 h-3.5 text-primary" />
            <span className="text-muted-foreground">Live development tracking</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gradient glow-text">
            Development Roadmap
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            What's done, what's cooking, and what's coming next. Nebrix is built in the open — track every milestone.
          </p>

          {/* Overall progress */}
          <div className="mt-10 max-w-md mx-auto glass rounded-2xl p-5">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Overall progress</span>
              <span className="text-2xl font-bold text-primary font-mono">{shownOverall}%</span>
            </div>
            <div className="h-3 rounded-full bg-background/60 overflow-hidden border border-border/40">
              <div
                className="h-full bg-gradient-primary rounded-full shadow-glow-sm transition-all duration-1500 ease-out"
                style={{ width: `${shownOverall}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={CheckCircle2} value={counts.done} label="Completed" accent="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" />
          <StatCard icon={Hammer} value={counts.progress} label="In Progress" accent="bg-amber-500/15 text-amber-400 border border-amber-500/30" />
          <StatCard icon={Clock} value={counts.planned} label="Planned" accent="bg-sky-500/15 text-sky-400 border border-sky-500/30" />
          <StatCard icon={Rocket} value={roadmap.length} label="Total Milestones" accent="bg-primary/15 text-primary border border-primary/30" />
        </div>
      </section>

      {/* Timeline */}
      <section className="container pb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-primary font-mono text-xs uppercase tracking-widest mb-3">Timeline</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Every milestone, in order</h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* vertical line */}
          <div className="absolute left-5 md:left-7 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/60 via-amber-500/40 to-sky-500/30" />

          {roadmap.map((item, i) => (
            <TimelineItem key={item.name} item={item} index={i} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Roadmap;
