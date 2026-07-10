import CrtOverlay from "@/components/CrtOverlay";
import BootGate from "@/components/BootGate";
import ScreenContent from "@/components/ScreenContent";

/** The full-screen 2D experience (original site) — used as fallback / lite mode. */
export default function Site2D() {
  return (
    <>
      <CrtOverlay />
      <BootGate storageKey="booted-2d">
        <ScreenContent />
      </BootGate>
    </>
  );
}
