import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Layout } from "@/components/Layout";
import { CodeBlock } from "@/components/CodeBlock";
import { HeroScene } from "@/components/three/HeroScene";
import { PartsField } from "@/components/three/PartsField";
import { InteractiveShape, type Shape } from "@/components/three/InteractiveShape";
import { InteractivePart } from "@/components/three/InteractivePart";
import { StatCounter } from "@/components/StatCounter";
import { Marquee } from "@/components/Marquee";
import { useReveal } from "@/hooks/use-reveal";
import {
  Code2, Box, Zap, Layout as LayoutIcon, Users, UserCircle2,
  Download, Github, MessageCircle, ArrowRight, Sparkles, Cpu, Layers,
  Boxes, Gauge, Workflow, Terminal, Rocket, Star,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features: Array<{
  icon: typeof Code2; title: string; desc: string; shape: Shape; soon?: boolean; tag: string;
}> = [
  { icon: Code2, title: "Lua Scripting Engine", desc: "Full Lua 5.4 runtime with intuitive APIs for fast iteration.", shape: "knot", tag: "scripting" },
  { icon: Box, title: "3D Part System", desc: "Composable parts and instances — build worlds from primitives.", shape: "box", tag: "world" },
  { icon: Zap, title: "Physics Engine", desc: "Realistic rigid-body physics powered by a fast native core.", shape: "sphere", tag: "physics" },
  { icon: LayoutIcon, title: "GUI System", desc: "Build UIs with frames, labels, buttons, and layouts.", shape: "cylinder", tag: "interface" },
  { icon: Users, title: "Multiplayer", desc: "Real-time multiplayer networking — coming soon.", soon: true, shape: "octa", tag: "network" },
  { icon: UserCircle2, title: "Custom Avatars", desc: "Player customization & accessories — coming soon.", soon: true, shape: "cone", tag: "identity" },
];

const sample = `-- Create a glowing red part
local part = Instance.new("Part")
part.Size = Vector3.new(4, 1, 4)
part.Color = Color3.fromRGB(225, 29, 72)
part.Position = Vector3.new(0, 5, 0)
part.Parent = Workspace

-- Animate it
task.spawn(function()
    while true do
        part.Position = part.Position + Vector3.new(0, 0.05, 0)
        task.wait(0.03)
    end
end)`;

const techStack = [
  { name: "C++20", icon: Cpu },
  { name: "OpenGL 4.6", icon: Layers },
  { name: "Lua 5.4", icon: Code2 },
  { name: "GLFW", icon: Workflow },
  { name: "Bullet Physics", icon: Zap },
  { name: "ImGui", icon: LayoutIcon },
  { name: "GLM", icon: Boxes },
  { name: "stb_image", icon: Sparkles },
];

const workflow = [
  { step: "01", title: "Script", desc: "Write game logic in familiar Lua with hot-reload support.", icon: Terminal },
  { step: "02", title: "Build", desc: "Compose worlds from primitives, models, and reusable parts.", icon: Boxes },
  { step: "03", title: "Ship", desc: "Export and share — instant iteration, native performance.", icon: Rocket },
];

const Home = () => {
  useReveal();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="" width={1920} height={1080} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute inset-0 noise-overlay" />
        </div>

        <div className="absolute inset-0 -z-[5] pointer-events-none">
          <HeroScene />
        </div>

        <div className="container py-20 md:py-36 relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-muted-foreground">Now in early access — V0.1</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] text-gradient glow-text">
              Create. Play.<br />
              <span className="text-shimmer">Imagine.</span>
            </h1>
            <p className="mt-6 text-base md:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
              Nebrix is a work-in-progress platform where anyone can create, share, and play games — powered by a real C++ engine.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-gradient-primary shadow-glow hover:opacity-90 text-base h-12 px-7">
                <a href="https://github.com/Mister-X-093/Nebrix-Engine/releases" target="_blank" rel="noreferrer">
                  <Download className="w-4 h-4" /> Download Latest
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border/60 h-12 px-7 text-base bg-background/40 backdrop-blur">
                <a href="https://github.com/Mister-X-093/Nebrix-Engine" target="_blank" rel="noreferrer">
                  <Github className="w-4 h-4" /> View GitHub
                </a>
              </Button>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-3 md:gap-4 max-w-md mx-auto text-center">
              {[["C++", "Native"], ["OpenGL", "Rendering"], ["Lua 5.4", "Scripting"]].map(([a, b]) => (
                <div key={a} className="glass rounded-xl py-3">
                  <div className="font-mono font-bold text-primary text-sm md:text-base">{a}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech marquee */}
      <section className="relative border-y border-border/40 bg-surface-elevated/40 backdrop-blur py-6">
        <div className="container mb-3 flex items-center justify-between gap-4">
          <p className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-muted-foreground">// powered by</p>
          <div className="h-px flex-1 bg-gradient-to-r from-border/60 to-transparent" />
        </div>
        <Marquee speed={28}>
          {techStack.map((t) => (
            <div key={t.name} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <t.icon className="w-4 h-4" />
              <span className="font-mono text-sm font-medium">{t.name}</span>
            </div>
          ))}
        </Marquee>
      </section>

      {/* 3D parts field band */}
      <section className="relative h-[260px] md:h-[360px] overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0">
          <PartsField />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/60 pointer-events-none" />
        <div className="relative h-full grid place-items-center text-center container">
          <div className="reveal">
            <p className="text-primary font-mono text-xs uppercase tracking-widest mb-2">Built from parts</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Worlds, made of primitives.</h2>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {[
            { v: 144, s: "fps", d: "Target framerate", icon: Gauge },
            { v: 0, s: "ms", d: "Engine overhead", icon: Zap },
            { v: 60, s: "+", d: "API methods", icon: Code2 },
            { v: 100, s: "%", d: "Open source", icon: Github },
          ].map((m, i) => (
            <div
              key={m.d}
              className="reveal relative overflow-hidden rounded-2xl border border-border/50 bg-surface-elevated p-5 md:p-6 hover:border-primary/40 transition-colors group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-glow opacity-0 group-hover:opacity-50 transition-opacity" />
              <m.icon className="w-5 h-5 text-primary mb-3" />
              <div className="text-3xl md:text-5xl font-extrabold tracking-tight font-mono">
                <StatCounter value={m.v} suffix={m.s} />
              </div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1">{m.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features — interactive 3D grid */}
      <section className="container py-16 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16 reveal">
          <div className="max-w-xl">
            <p className="text-primary font-mono text-xs uppercase tracking-widest mb-3">// features</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Everything you need <span className="text-gradient">to build</span>
            </h2>
          </div>
          <p className="text-muted-foreground md:text-right md:max-w-sm text-sm md:text-base">
            A complete toolkit for modern 3D game development. Hover the shapes — they react.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {features.map((f, idx) => (
            <Card
              key={f.title}
              className="reveal group relative overflow-hidden bg-surface-elevated border-border/50 hover:border-primary/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow-sm"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-gradient-glow opacity-0 group-hover:opacity-70 transition-opacity duration-500" />

              <div className="relative h-44 md:h-48 border-b border-border/40 bg-gradient-to-b from-background/40 to-surface-elevated overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-20" />
                <div className="absolute inset-0">
                  <InteractiveShape shape={f.shape} />
                </div>
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  {String(idx + 1).padStart(2, "0")} · {f.tag}
                </div>
                {f.soon && (
                  <span className="absolute top-2.5 right-2.5 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-primary font-semibold backdrop-blur">
                    Soon
                  </span>
                )}
              </div>

              <div className="relative p-5 md:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 grid place-items-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-colors">
                    <f.icon className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base md:text-lg">{f.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="container py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 reveal">
          <p className="text-primary font-mono text-xs uppercase tracking-widest mb-3">// workflow</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Three steps. One engine.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 relative">
          <div className="hidden md:block absolute top-1/2 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          {workflow.map((w, i) => (
            <div
              key={w.step}
              className="reveal relative rounded-2xl border border-border/50 bg-surface-elevated p-6 md:p-8 hover:border-primary/40 hover:-translate-y-1 transition-all"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="font-mono text-5xl font-extrabold text-primary/20 absolute top-3 right-4 select-none">
                {w.step}
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 grid place-items-center mb-4">
                <w.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">{w.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engine showcase — interactive part */}
      <section className="container py-16 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1 reveal">
            <p className="text-primary font-mono text-xs uppercase tracking-widest mb-3">// under the hood</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              A real engine.<br /><span className="text-gradient">Real performance.</span>
            </h2>
            <p className="mt-5 text-muted-foreground text-base md:text-lg">
              Nebrix isn't a wrapper. It's a native C++ engine with OpenGL rendering and a custom Lua bridge — built from the ground up for speed.
            </p>
            <div className="mt-8 space-y-3">
              {[
                { icon: Cpu, title: "Native C++ core", desc: "Direct hardware access, zero overhead.", stat: "0ms" },
                { icon: Layers, title: "OpenGL rendering", desc: "Modern pipeline with real-time 3D.", stat: "144fps" },
                { icon: Code2, title: "Lua 5.4 bridge", desc: "Familiar scripting with full engine access.", stat: "5.4" },
              ].map((i) => (
                <div key={i.title} className="group flex items-center gap-4 p-3 rounded-xl border border-border/40 bg-surface-elevated/60 hover:border-primary/40 hover:bg-surface-elevated transition-all">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 grid place-items-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <i.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm md:text-base">{i.title}</div>
                    <div className="text-xs md:text-sm text-muted-foreground truncate">{i.desc}</div>
                  </div>
                  <div className="font-mono text-xs md:text-sm text-primary font-bold tabular-nums">{i.stat}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 reveal">
            <div className="relative aspect-square max-w-[560px] mx-auto">
              <div className="absolute -inset-8 bg-gradient-glow opacity-60 blur-3xl" />
              <div className="relative rounded-3xl overflow-hidden border border-border/50 shadow-elevated h-full bg-gradient-to-br from-surface-elevated via-background to-surface-elevated">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <InteractivePart />
                <div className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  live · webgl
                </div>
                <div className="absolute top-3 right-3 glass rounded-full px-3 py-1 text-[10px] font-mono text-muted-foreground">
                  drag · click
                </div>
                <div className="absolute bottom-3 left-3 right-3 glass rounded-xl px-3 py-2 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
                  <span><span className="text-primary">▸</span> Part.new()</span>
                  <span className="hidden sm:inline">tap to morph</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-20 reveal">
          <CodeBlock code={sample} />
        </div>
      </section>

      {/* Download */}
      <section className="container py-20 md:py-24">
        <div className="relative rounded-3xl overflow-hidden border border-border/50 bg-surface-elevated p-8 md:p-16 text-center reveal">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-glow opacity-40 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] font-mono uppercase tracking-wider mb-4">
              <Star className="w-3 h-3" /> Latest release
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Nebrix Studio V0.1</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
              Get started building with Nebrix today. Free, open-source, and growing fast.
            </p>
            <Button asChild size="lg" className="mt-8 bg-gradient-primary shadow-glow h-12 px-8 text-base">
              <a href="https://github.com/Mister-X-093/Nebrix-Engine/releases" target="_blank" rel="noreferrer">
                <Download className="w-4 h-4" /> Download Now
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Community + GitHub */}
      <section className="container py-20 md:py-24 grid md:grid-cols-2 gap-4 md:gap-6">
        <Card className="reveal p-6 md:p-8 bg-surface-elevated border-border/50 hover:border-primary/40 hover:shadow-glow-sm transition-all">
          <MessageCircle className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-2xl font-bold mb-2">Join the community</h3>
          <p className="text-muted-foreground mb-6 text-sm md:text-base">Chat with other creators, share your projects, and get help on Discord.</p>
          <div className="flex items-center gap-4 mb-6 flex-wrap">
            <div className="flex items-center gap-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-mono">Online now</span>
            </div>
            <div className="text-sm text-muted-foreground font-mono">Growing community</div>
          </div>
          <Button asChild variant="outline" className="border-primary/40 text-primary hover:bg-primary/10">
            <a href="https://discord.com/invite/XTa4GwaJFY" target="_blank" rel="noreferrer">
              Join Discord <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </Card>

        <Card className="reveal p-6 md:p-8 bg-surface-elevated border-border/50 hover:border-primary/40 hover:shadow-glow-sm transition-all">
          <Github className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-2xl font-bold mb-2">Open source</h3>
          <p className="text-muted-foreground mb-6 text-sm md:text-base">Nebrix is built in the open. Contribute, fork, or just explore the source.</p>
          <div className="font-mono text-xs md:text-sm text-muted-foreground mb-6 break-all">
            <span className="text-primary">$</span> git clone https://github.com/Puppyrjcw/Nebrix
          </div>
          <Button asChild variant="outline" className="border-primary/40 text-primary hover:bg-primary/10">
            <a href="https://github.com/Puppyrjcw/Nebrix" target="_blank" rel="noreferrer">
              View Repository <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </Card>
      </section>
    </Layout>
  );
};

export default Home;
