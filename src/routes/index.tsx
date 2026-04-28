import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Zap, MapPin, QrCode, Wallet, ShieldCheck, ArrowRight, BatteryCharging, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-float" style={{ animationDelay: "4s" }} />

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2 animate-fade-in-up">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <Zap className="h-5 w-5 text-primary-foreground" fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight">TechHive<span className="text-gradient"> EV</span></span>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-border/50 bg-card/5 px-4 py-2 text-xs text-muted-foreground backdrop-blur-md md:flex animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Network Online
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-12 pb-20 text-center md:pt-20">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary backdrop-blur-md animate-fade-in-up">
          <Sparkles className="h-3.5 w-3.5" />
          Smarter charging for every journey
        </div>

        <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Power your drive with <span className="text-gradient animate-gradient">TechHive EV</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Find stations, scan, charge, and pay — all in one seamless experience built for the future of electric mobility.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Button
            size="lg"
            className="group relative h-14 overflow-hidden rounded-full bg-gradient-primary px-8 text-base font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-105 hover:shadow-elegant animate-pulse-glow"
          >
            <ShieldCheck className="mr-2 h-5 w-5" />
            Login with Clerk
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="group h-14 rounded-full border-border/60 bg-card/5 px-8 text-base font-semibold backdrop-blur-md transition-smooth hover:scale-105 hover:bg-card/10 hover:border-primary/50"
          >
            <BatteryCharging className="mr-2 h-5 w-5 text-primary" />
            Login as User
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          {[
            { value: "2,400+", label: "Stations" },
            { value: "50K+", label: "Drivers" },
            { value: "99.9%", label: "Uptime" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border/40 bg-card/5 p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-gradient md:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="mt-20 grid w-full gap-5 md:grid-cols-3">
          {[
            { icon: MapPin, title: "Find Stations", desc: "Locate nearby chargers on an interactive live map." },
            { icon: QrCode, title: "Scan & Charge", desc: "Tap a QR to instantly start a charging session." },
            { icon: Wallet, title: "Easy Payments", desc: "Pay with Wallet, Telebirr, CBE Birr, M-Pesa or Arifpay." },
          ].map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-3xl border border-border/40 bg-card/5 p-6 text-left backdrop-blur-md transition-smooth hover:-translate-y-2 hover:border-primary/40 hover:bg-card/10 animate-fade-in-up"
              style={{ animationDelay: `${0.5 + i * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-primary opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-10" />
              <div className="relative">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-border/30 px-6 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TechHive EV — Drive safe, stay charged.
      </footer>
    </div>
  );
}
