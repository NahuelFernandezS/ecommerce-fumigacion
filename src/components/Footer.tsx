import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white tracking-tight">PestControl Pro</h3>
            <p className="text-zinc-400 leading-relaxed max-w-sm">
              Soluciones profesionales para el manejo de plagas en su hogar y empresa. Brindamos resultados seguros, garantizados y eficaces para mantener sus entornos libres de plagas.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Socials */}
          <div className="space-y-6">
            <div>
              <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contáctenos</h4>
              <ul className="space-y-3">
                <li className="flex items-center text-zinc-400 group">
                  <Phone className="w-5 h-5 mr-3 text-emerald-500 group-hover:text-emerald-400 transition-colors" />
                  <span>1-800-PEST-PRO</span>
                </li>
                <li className="flex items-center text-zinc-400 group">
                  <Mail className="w-5 h-5 mr-3 text-emerald-500 group-hover:text-emerald-400 transition-colors" />
                  <span>support@pestcontrolpro.com</span>
                </li>
                <li className="flex items-start text-zinc-400 group mt-3">
                  <MapPin className="w-5 h-5 mr-3 mt-1 text-emerald-500 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
                  <span className="leading-snug">123 Industrial Pkwy,<br />Seattle, WA 98101</span>
                </li>
              </ul>
            </div>
            
            {/* Social Icons Row */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="bg-zinc-800 text-zinc-300 hover:bg-emerald-600 hover:text-white rounded-full p-2.5 transition-all duration-300" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-zinc-800 text-zinc-300 hover:bg-emerald-600 hover:text-white rounded-full p-2.5 transition-all duration-300" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-zinc-800 text-zinc-300 hover:bg-emerald-600 hover:text-white rounded-full p-2.5 transition-all duration-300" aria-label="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-zinc-800/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} PestControl Pro. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="text-zinc-500 hover:text-emerald-400 transition-colors">Política de Privacidad</Link>
            <Link to="/terms" className="text-zinc-500 hover:text-emerald-400 transition-colors">Términos de Servicio</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
