import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  ScanFace,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react'

export function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    )
  }

  switch (project.visualType) {
    case 'hrms-mobile':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950/80 via-[#091026] to-violet-950/80 p-5">
          <div className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-sky-500/20 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-violet-500/25 blur-2xl" />
          {/* Phone mockup */}
          <div className="relative w-44 rounded-3xl border border-slate-700/70 bg-[#0b1224]/95 p-3 shadow-2xl shadow-blue-950/70 transition duration-500 group-hover:-translate-y-1">
            <div className="mx-auto mb-2.5 h-1 w-12 rounded-full bg-slate-700" />
            <div className="rounded-xl bg-gradient-to-r from-blue-600/80 to-violet-600/80 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-medium text-blue-100">
                <span>Attendance</span>
                <Clock className="h-3 w-3" />
              </div>
              <p className="mt-1 text-xs font-bold text-white">Check-In Ready</p>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2">
                <CalendarCheck className="h-3.5 w-3.5 text-sky-400" />
                <p className="mt-1 text-[9px] text-slate-300">Leave</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2">
                <Wallet className="h-3.5 w-3.5 text-violet-400" />
                <p className="mt-1 text-[9px] text-slate-300">Payroll</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2">
                <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
                <p className="mt-1 text-[9px] text-slate-300">Patrol</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2">
                <Users className="h-3.5 w-3.5 text-fuchsia-400" />
                <p className="mt-1 text-[9px] text-slate-300">Profile</p>
              </div>
            </div>
          </div>
        </div>
      )

    case 'face-recognition':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-violet-950/80 via-[#081024] to-sky-950/80 p-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.16),transparent_65%)]" />
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-sky-400/35 bg-slate-950/70 shadow-xl shadow-sky-900/30 transition duration-500 group-hover:scale-105">
              {/* Scanner corners */}
              <span className="absolute -top-1 -left-1 h-4 w-4 rounded-tl-md border-t-2 border-l-2 border-sky-400" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-tr-md border-t-2 border-r-2 border-sky-400" />
              <span className="absolute -bottom-1 -left-1 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-violet-400" />
              <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-br-md border-b-2 border-r-2 border-violet-400" />
              <ScanFace className="h-14 w-14 text-sky-300/90" />
              <div className="absolute inset-x-2 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-80" />
            </div>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Automated Verification Flow
            </div>
          </div>
        </div>
      )

    case 'hrms-web':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950/80 via-[#080f23] to-blue-950/80 p-5">
          {/* Browser mockup */}
          <div className="w-full max-w-[270px] overflow-hidden rounded-xl border border-slate-700/70 bg-[#0b1224]/95 shadow-2xl shadow-black/40 transition duration-500 group-hover:-translate-y-1">
            <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900/90 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-rose-400/75" />
              <span className="h-2 w-2 rounded-full bg-amber-400/75" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
              <div className="ml-2 h-2.5 flex-1 rounded-full bg-slate-800" />
            </div>
            <div className="grid grid-cols-3 gap-2 p-3">
              <div className="col-span-1 space-y-1.5 rounded-lg bg-slate-900/80 p-2">
                <div className="h-2 w-full rounded bg-violet-500/50" />
                <div className="h-1.5 w-4/5 rounded bg-slate-700" />
                <div className="h-1.5 w-3/4 rounded bg-slate-700" />
                <div className="h-1.5 w-5/6 rounded bg-slate-700" />
              </div>
              <div className="col-span-2 space-y-2">
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-2">
                    <Users className="h-3.5 w-3.5 text-sky-400" />
                    <div className="mt-1.5 h-1.5 w-10 rounded bg-slate-600" />
                  </div>
                  <div className="rounded-lg border border-violet-500/20 bg-violet-500/10 p-2">
                    <Wallet className="h-3.5 w-3.5 text-violet-400" />
                    <div className="mt-1.5 h-1.5 w-10 rounded bg-slate-600" />
                  </div>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2 space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-slate-700/90" />
                  <div className="h-1.5 w-5/6 rounded bg-slate-700/70" />
                  <div className="h-1.5 w-2/3 rounded bg-slate-700/60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'bank-onboarding':
    default:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950/85 via-[#070f22] to-purple-950/80 p-5">
          <div className="relative w-full max-w-[265px] rounded-2xl border border-slate-700/70 bg-[#0b1328]/95 p-4 shadow-2xl shadow-indigo-950/60 transition duration-500 group-hover:-translate-y-1">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600">
                  <Building2 className="h-4 w-4 text-white" />
                </div>
                <span className="text-xs font-semibold text-white">Customer Onboarding</span>
              </div>
              <ShieldCheck className="h-4 w-4 text-sky-400" />
            </div>

            {/* Step progress indicator */}
            <div className="mt-3 flex items-center justify-between gap-1.5">
              {['Profile', 'KYC', 'Review'].map((step, index) => (
                <div key={step} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                      index < 2
                        ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white'
                        : 'border border-slate-600 bg-slate-900 text-slate-300'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <span className="text-[10px] text-slate-400">{step}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-lg border border-sky-500/20 bg-sky-500/10 px-2.5 py-2">
              <FileCheck2 className="h-4 w-4 shrink-0 text-sky-400" />
              <span className="text-[11px] font-medium text-sky-200">
                Digital KYC & Account Setup
              </span>
            </div>
          </div>
        </div>
      )
  }
}
