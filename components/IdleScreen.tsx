import { profile } from "@/data/portfolio";

/**
 * Non-interactive "attract screen" shown on the 3D monitor while idle.
 * Authored at the screen's native pixel size; clicking the monitor boots in.
 */
export default function IdleScreen() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-term-bg px-16 font-mono text-term-green">
      <div className="screen-fx" aria-hidden />

      <pre className="text-glow text-2xl leading-relaxed text-term-greenDim">{`PHOSPHOR OS v3.14
> mounting /dev/portfolio ... OK
> user: ${profile.handle}@dev
> status: online`}</pre>

      <div className="mt-10 font-pixel text-4xl leading-relaxed text-term-green text-glow-strong">
        {profile.name}
      </div>
      <div className="mt-4 text-3xl text-term-greenBright text-glow">
        {profile.role}
      </div>

      <div className="mt-16 animate-pulseGlow font-pixel text-2xl text-term-green">
        ▶ CLICK THE MONITOR TO BOOT IN
        <span className="animate-blink">_</span>
      </div>
    </div>
  );
}
