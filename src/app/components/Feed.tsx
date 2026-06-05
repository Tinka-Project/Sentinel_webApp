import { MapPin, CheckCircle, Clock } from 'lucide-react';

export default function Feed() {
  const recentReports = [
    {
      id: 1,
      user: 'María González',
      type: 'Incendio Forestal',
      location: 'Zona Norte',
      status: 'Validado',
      time: 'Hace 15 min',
      validated: true,
    },
    {
      id: 2,
      user: 'Carlos Mendoza',
      type: 'Humo Visible',
      location: 'Zona Este',
      status: 'Pendiente',
      time: 'Hace 32 min',
      validated: false,
    },
    {
      id: 3,
      user: 'Ana Rodríguez',
      type: 'Incendio Controlado',
      location: 'Zona Sur',
      status: 'Validado',
      time: 'Hace 1 hora',
      validated: true,
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="border-b border-[#3a3a3f] bg-[#1a1a1f] px-6 py-5">
        <h1 className="text-xl text-white">Reportes</h1>
        <p className="mt-1 text-sm text-gray-400">Actividad reciente de tu comunidad</p>
      </div>

      <div className="px-6 py-5">
        <h2 className="mb-4 text-lg text-white">Reportes Recientes</h2>
        <div className="space-y-3">
          {recentReports.map((report) => (
            <div key={report.id} className="rounded-[12px] border border-[#3a3a3f] bg-[#1a1a1f] p-4">
              <div className="mb-2 flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] text-sm text-white">
                      {report.user[0]}
                    </div>
                    <span className="text-white">{report.user}</span>
                  </div>
                  <p className="text-sm text-gray-400">{report.type}</p>
                </div>
                <span
                  className={`flex items-center gap-1 rounded-[8px] border px-3 py-1 text-xs ${
                    report.validated
                      ? 'border-[#15803d] bg-[#1f3f2f] text-[#10b981]'
                      : 'border-[#c2410c] bg-[#3f2f1f] text-[#f97316]'
                  }`}
                >
                  {report.validated ? (
                    <>
                      <CheckCircle size={14} />
                      {report.status}
                    </>
                  ) : (
                    <>
                      <Clock size={14} />
                      {report.status}
                    </>
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {report.location}
                </span>
                <span>{report.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
