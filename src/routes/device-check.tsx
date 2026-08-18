import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, CameraOff, Check, Mic, Monitor, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { StepShell } from "@/components/app/Shell";
import { ErrorState } from "@/components/app/States";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/device-check")({
  head: () => ({
    meta: [
      { title: "Camera & mic check — InterviewCoach" },
      {
        name: "description",
        content:
          "Check your camera, microphone and lighting before the mock interview round begins.",
      },
      { property: "og:title", content: "Camera & mic check — InterviewCoach" },
      {
        property: "og:description",
        content: "Verify camera, microphone and framing before your mock interview starts.",
      },
    ],
  }),
  component: DeviceCheckPage,
});

function DeviceCheckPage() {
  const [camera, setCamera] = useState(true);
  const [mic, setMic] = useState(true);
  const [denied, setDenied] = useState(false);
  const ready = camera && mic && !denied;

  return (
    <StepShell
      step="device-check"
      eyebrow="Step 3 of 6"
      title="Camera and microphone check"
      description="Frame yourself the way you would on the real call. Eye level, face lit, background quiet."
      aside={
        <>
          <div className="panel p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Readiness
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <CheckRow ok={camera && !denied} icon={Camera} label="Camera detected" />
              <CheckRow ok={mic && !denied} icon={Mic} label="Microphone input" />
              <CheckRow ok icon={Volume2} label="Speaker output" />
              <CheckRow ok icon={Monitor} label="Desktop viewport" />
            </ul>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="quiet" className="mt-5 w-full">
                  Interview rules
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Before you start</DialogTitle>
                  <DialogDescription>
                    The round runs uninterrupted, the way a real screen would.
                  </DialogDescription>
                </DialogHeader>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>· Each question has a short prep timer, then a fixed answer window.</li>
                  <li>· You can skip a question, but skipped answers score zero.</li>
                  <li>· Ending early still produces a report for answered questions.</li>
                </ul>
                <DialogFooter>
                  <Link to="/interview">
                    <Button variant="hero">Got it</Button>
                  </Link>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Link to="/interview" className="mt-3 block">
              <Button variant="hero" size="lg" className="w-full" disabled={!ready}>
                Start interview <ArrowRight />
              </Button>
            </Link>
          </div>
        </>
      }
    >
      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="font-mono text-xs text-muted-foreground">PREVIEW</span>
          <Badge variant={ready ? "success" : "danger"}>{ready ? "Ready" : "Blocked"}</Badge>
        </div>
        <div className="relative aspect-video bg-elevated/50">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            {camera && !denied ? (
              <>
                <Camera className="size-8 text-primary" />
                <p className="text-sm">Camera preview appears here during the round.</p>
              </>
            ) : (
              <>
                <CameraOff className="size-8" />
                <p className="text-sm">Camera is off</p>
              </>
            )}
          </div>
          <div className="pointer-events-none absolute inset-8 rounded-full border border-dashed border-border-strong/60" />
        </div>
      </section>

      {denied && (
        <ErrorState
          title="Browser permission blocked"
          description="Your browser denied access to the camera or microphone. Allow access from the address bar, then re-check devices."
          onRetry={() => setDenied(false)}
        />
      )}

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Devices</h2>
        <div className="mt-5 space-y-4">
          <ToggleRow
            id="camera"
            label="Camera"
            hint="Used for eye contact and posture signals."
            checked={camera}
            onChange={setCamera}
          />
          <ToggleRow
            id="mic"
            label="Microphone"
            hint="Used for pace, clarity and filler-word detection."
            checked={mic}
            onChange={setMic}
          />
          <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
            <div>
              <p className="text-sm font-medium">Simulate a blocked permission</p>
              <p className="text-xs text-muted-foreground">Preview the error state.</p>
            </div>
            <Switch checked={denied} onCheckedChange={setDenied} />
          </div>
        </div>
      </section>
    </StepShell>
  );
}

function ToggleRow({
  id,
  label,
  hint,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
      <div>
        <Label htmlFor={id} className="text-sm font-medium">
          {label}
        </Label>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function CheckRow({
  ok,
  icon: Icon,
  label,
}: {
  ok: boolean;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4" />
        {label}
      </span>
      <span
        className={cn(
          "flex size-5 items-center justify-center rounded-full border",
          ok ? "border-success/50 bg-success/15 text-success" : "border-border text-muted-foreground",
        )}
      >
        {ok ? <Check className="size-3" /> : "–"}
      </span>
    </li>
  );
}
