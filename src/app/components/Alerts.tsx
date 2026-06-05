import { Camera, Upload, MapPin, Send } from 'lucide-react';

export default function Alerts() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="bg-[#1a1a1f] px-6 py-5 border-b border-[#3a3a3f]">
        <h1 className="text-2xl text-[#ef4444]">¡Alertas!</h1>
        <p className="text-sm text-gray-400 mt-1">Reporta incidentes en tu zona</p>
      </div>

      {/* Quick Report Form */}
      <div className="px-6 py-5 space-y-5">
        {/* Disaster Type Selector */}
        <div>
          <label className="block text-white mb-2">Tipo de Desastre</label>
          <select className="w-full bg-[#1a1a1f] border border-[#3a3a3f] rounded-[12px] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#10b981]">
            <option>Incendio Forestal</option>
            <option>Inundación</option>
            <option>Terremoto</option>
            <option>Deslizamiento</option>
            <option>Otro</option>
          </select>
        </div>

        {/* Photo Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-[#f97316] hover:bg-[#ea580c] rounded-[12px] px-4 py-4 flex items-center justify-center gap-2 text-white transition-all">
            <Camera size={24} />
            <span>Tomar Foto</span>
          </button>
          <button className="flex-1 bg-[#10b981] hover:bg-[#059669] rounded-[12px] px-4 py-4 flex items-center justify-center gap-2 text-white transition-all">
            <Upload size={24} />
            <span>Cargar Imagen</span>
          </button>
        </div>

        {/* Photo Preview */}
        <div className="bg-[#1a1a1f] border border-[#3a3a3f] rounded-[12px] p-3">
          <div className="aspect-video rounded-[8px] overflow-hidden bg-[#2a2a2f]">
            <img
              src="https://images.unsplash.com/photo-1615092296061-e2ccfeb2f3d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkZmlyZSUyMGZvcmVzdCUyMGZpcmUlMjBlbWVyZ2VuY3l8ZW58MXx8fHwxNzgwNjM2OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Incendio prueba"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-sm text-gray-400 mt-2">Incendio prueba</p>
        </div>

        {/* Location Map Snippet */}
        <div>
          <label className="block text-white mb-2 flex items-center gap-2">
            <MapPin size={18} className="text-[#10b981]" />
            Ubicación GPS
          </label>
          <div className="bg-[#1a1a1f] border border-[#3a3a3f] rounded-[12px] p-3">
            <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-[#2a2a2f] relative">
              {/* Mini map grid */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-6 grid-rows-6 h-full">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className="border border-gray-600" />
                  ))}
                </div>
              </div>
              {/* Location marker */}
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin size={40} className="text-[#ef4444]" fill="#ef4444" />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Lat: -16.5000, Lng: -68.1500
            </p>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-white mb-2">Descripción (Opcional)</label>
          <textarea
            className="w-full bg-[#1a1a1f] border border-[#3a3a3f] rounded-[12px] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#10b981] resize-none"
            rows={3}
            placeholder="Describe lo que observas..."
          />
        </div>

        {/* Submit Button */}
        <button className="w-full bg-[#10b981] hover:bg-[#059669] rounded-[12px] px-6 py-4 flex items-center justify-center gap-3 text-white text-lg transition-all shadow-lg">
          <Send size={24} />
          <span>Enviar Reporte</span>
        </button>
      </div>
    </div>
  );
}
