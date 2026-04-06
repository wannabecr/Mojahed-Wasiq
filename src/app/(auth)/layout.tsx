import { Zap } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel - form */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 lg:px-8">
        <div className="w-full max-w-sm">{children}</div>
      </div>

      {/* Right panel - branding (hidden on mobile) */}
      <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-center relative overflow-hidden bg-zinc-900 border-l border-zinc-800">
        {/* Glow */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />
        </div>

        <div className="relative px-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-500/30">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Flowspace</span>
          </div>

          <blockquote className="border-l-2 border-indigo-500 pl-6 mb-8">
            <p className="text-2xl font-medium text-white leading-relaxed mb-4">
              &ldquo;Flowspace replaced three tools for us. Our sprint velocity went up 40% in the first month.&rdquo;
            </p>
            <footer className="text-zinc-400">
              <span className="font-semibold text-white">Sarah Chen</span> · CTO at Axiom Labs
            </footer>
          </blockquote>

          <div className="grid grid-cols-2 gap-4 mt-12">
            {[
              { label: "Teams using Flowspace", value: "2,000+" },
              { label: "Tasks completed", value: "1.2M+" },
              { label: "Avg. velocity increase", value: "38%" },
              { label: "Uptime SLA", value: "99.99%" },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl bg-white/5 border border-white/10 p-4">
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-sm text-zinc-400 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
