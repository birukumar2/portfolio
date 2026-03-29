interface Certification {
  title: string;
  org: string;
  date: string;
  id?: string;
  skills?: string;
}

interface Props {
  certification: Certification;
}

export default function CertificationCard({ certification }: Props) {
  return (
    <div className="group relative p-6 bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-lg hover:border-green-500/60 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 to-emerald-500/0 group-hover:from-green-500/10 group-hover:to-emerald-500/10 transition-all duration-300" />

      <div className="relative z-10 space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-bold text-green-400 leading-snug">{certification.title}</h3>
        </div>

        <p className="text-sm text-green-300 font-semibold">{certification.org}</p>

        <p className="text-xs text-gray-400">{certification.date}</p>

        {certification.id && (
          <div className="pt-2 border-t border-green-500/20">
            <p className="text-xs text-gray-500">
              ID: <span className="text-gray-400 font-mono">{certification.id}</span>
            </p>
          </div>
        )}

        {certification.skills && (
          <div className="pt-2 border-t border-green-500/20">
            <p className="text-xs text-gray-300">{certification.skills}</p>
          </div>
        )}
      </div>

      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-green-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
