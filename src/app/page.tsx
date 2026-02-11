"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { HudPill } from "@/components/hud/HudPill";
import { palettes, type Palette } from "@/lib/palettes";

type CssVars = Record<`--${string}`, string>;
type CssVarStyle = React.CSSProperties & CssVars;

function formatCssVars(vars: CssVars) {
  const entries = Object.entries(vars);
  const lines = entries.map(([k, v]) => `  ${k}: ${v};`);
  return `:root {\n${lines.join("\n")}\n}\n`;
}

function CopyVarsButton({ palette }: { palette: Palette }) {
  const [copied, setCopied] = useState(false);
  const css = useMemo(() => formatCssVars(palette.vars), [palette.vars]);

  return (
    <Button
      size="sm"
      variant="secondary"
      onClick={async () => {
        await navigator.clipboard.writeText(css);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 900);
      }}
    >
      {copied ? "Copied" : "Copy CSS vars"}
    </Button>
  );
}

function PreviewPanel({ palette }: { palette: Palette }) {
  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-border/60 bg-background text-foreground shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
      style={palette.vars as unknown as React.CSSProperties}
    >
      <div
        className="pointer-events-none absolute -inset-x-18 -top-24 h-56 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 60%, color-mix(in oklch, var(--primary) 24%, transparent), transparent 70%)",
        }}
      />

      <div className="relative flex flex-col gap-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold tracking-tight">{palette.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{palette.tagline}</p>
          </div>
          <Badge className="border border-border/60 bg-accent/70 text-accent-foreground">
            {palette.key}
          </Badge>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground/90">HUD</p>
              <p className="text-xs text-muted-foreground">Listening vs Processing</p>
            </div>
            <CopyVarsButton palette={palette} />
          </div>
          <Separator className="my-4 opacity-60" />
          <div className="grid grid-cols-1 gap-3">
            <HudPill mode="listening" />
            <HudPill mode="processing" />
          </div>
        </div>

        <Card className="border-border/60 bg-card/55">
          <div className="space-y-2 p-5">
            <p className="text-xs tracking-[0.22em] text-muted-foreground">TOKENS</p>
            <p className="text-sm text-muted-foreground">
              Copy the variables above, paste into your app’s `:root`.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">Palette Explorer</h1>
          <p className="max-w-3xl text-sm text-muted-foreground">
            Compare palettes side-by-side. Each palette includes HUD waveform colors (listening +
            processing).
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {palettes.map((palette) => (
            <PreviewPanel key={palette.key} palette={palette} />
          ))}
        </div>
      </div>
    </div>
  );
}

