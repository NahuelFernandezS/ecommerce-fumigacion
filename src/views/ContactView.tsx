import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function ContactView() {
  return (
    <div className="py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left Column (Get in Touch) */}
        <div className="flex flex-col">
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">Contáctenos</h1>
          <p className="text-zinc-400 mb-8 max-w-lg">
            ¿Tiene preguntas sobre nuestros productos de control de plagas o necesita consejo experto? 
            Envíenos un mensaje y nuestro equipo se pondrá en contacto con usted en breve.
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-zinc-300">Nombre Completo</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="Juan Pérez"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-zinc-300">Correo Electrónico</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="juan@ejemplo.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-zinc-300">Asunto</label>
              <input 
                type="text" 
                id="subject" 
                className="w-full bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                placeholder="¿En qué podemos ayudarle?"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-zinc-300">Mensaje</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                placeholder="Cuéntenos sobre las plagas que está enfrentando..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-lg shadow-emerald-900/20"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>

        {/* Right Column (Contact Information) */}
        <div className="flex flex-col space-y-8 lg:mt-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Información de Contacto</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-full text-emerald-500 flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Nuestra Ubicación</h3>
                  <p className="text-zinc-400">123 Industrial Pkwy<br />Seattle, WA 98101</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-full text-emerald-500 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Número de Teléfono</h3>
                  <p className="text-zinc-400">1-800-PEST-PRO<br />(Mon-Fri, 9am-6pm)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-full text-emerald-500 flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Correo Electrónico</h3>
                  <p className="text-zinc-400">support@pestcontrolpro.com<br />sales@pestcontrolpro.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-full text-emerald-500 flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Horario de Atención</h3>
                  <p className="text-zinc-400">Lunes - Viernes: 8:00 AM - 6:00 PM<br />Sábado: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Placeholder */}
          <div className="bg-zinc-800 aspect-video rounded-xl flex items-center justify-center border border-zinc-700 overflow-hidden shadow-inner">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
              <p className="text-zinc-500 font-medium">Espacio para Mapa</p>
              <p className="text-zinc-600 text-sm mt-1">Área interactiva para iframe de Google Maps</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
