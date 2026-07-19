import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlassCard } from "@/components/ui/GlassCard";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-5 pt-20">
      <GlassCard className="max-w-md p-10 text-center" gradient strong>
        <p className="font-mono text-xs tracking-widest text-accent uppercase">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm text-muted">
          The page or project you&apos;re looking for doesn&apos;t exist.
        </p>
        <MagneticButton href="/" className="mt-6">
          Back home
        </MagneticButton>
      </GlassCard>
    </div>
  );
}
