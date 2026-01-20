
import React from "react";
import { companyInfo, services } from "../data/mockData";
import { SolarCalculator } from "../components/SolarCalculator";
import { Hero } from "../components/Hero";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
             {/* Logo Placeholder */}
             <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-slate-900">W</span>
             </div>
             <span className="text-xl font-bold text-white tracking-tight">WAPY <span className="text-yellow-500">SOLAR</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#inicio" className="hover:text-yellow-400 transition-colors">Inicio</a>
            <a href="#servicios" className="hover:text-yellow-400 transition-colors">Servicios</a>
            <a href="#cotizador" className="hover:text-yellow-400 transition-colors">Cotizador</a>
            <a href="#contacto" className="hover:text-yellow-400 transition-colors">Contacto</a>
            <Button variant="outline" className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-slate-900">
              (744) 485-6868
            </Button>
          </div>
        </div>
      </nav>

      <main>
        <div id="inicio">
          <Hero />
        </div>

        {/* Trust Badge Section */}
        <div className="bg-slate-100 dark:bg-slate-900 py-12 border-b">
          <div className="container mx-auto px-4 text-center">
            <p className="text-slate-500 text-sm uppercase tracking-widest mb-6 font-semibold">Tecnología y Confianza desde 2008</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Placeholders for partner logos - using text for now or simple icons */}
              <div className="text-2xl font-bold text-slate-400 flex items-center justify-center gap-2">
                 <span className="text-green-600">FIDE</span> CERTIFIED
              </div>
              <div className="text-xl font-bold text-slate-400">SolarEdge</div>
              <div className="text-xl font-bold text-slate-400">Fronius</div>
              <div className="text-xl font-bold text-slate-400">Canadian Solar</div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section id="servicios" className="py-24 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Soluciones Energéticas Integrales
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                Desde residencias en Acapulco hasta ranchos sin acceso a la red. Tenemos la tecnología adecuada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-slate-200 dark:border-slate-800">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader>
                    <div className="mb-4 p-3 bg-slate-100 dark:bg-slate-900 w-fit rounded-xl group-hover:bg-yellow-500/10 transition-colors">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Calculator */}
        <SolarCalculator />

        {/* Contact Section */}
        <section id="contacto" className="py-24 bg-slate-950 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Contáctanos</h2>
                <p className="text-slate-400 text-lg mb-8">
                  Estamos ubicados en el corazón de Acapulco. Visítanos o llámanos para una asesoría gratuita.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-yellow-500 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white">Dirección</h4>
                      <p className="text-slate-400">{companyInfo.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-yellow-500 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white">Teléfono</h4>
                      <p className="text-slate-400">{companyInfo.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-yellow-500 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white">Email</h4>
                      <p className="text-slate-400">{companyInfo.email}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <Button variant="ghost" className="hover:bg-blue-600 hover:text-white">
                    <Facebook className="h-6 w-6" />
                  </Button>
                  <Button variant="ghost" className="hover:bg-pink-600 hover:text-white">
                    <Instagram className="h-6 w-6" />
                  </Button>
                </div>
              </div>

              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <form className="space-y-6">
                  <h3 className="text-2xl font-bold mb-4">Envíanos un mensaje</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Nombre</label>
                        <input className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 outline-none" placeholder="Tu nombre" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Teléfono</label>
                        <input className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 outline-none" placeholder="744..." />
                    </div>
                  </div>
                  <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Mensaje</label>
                      <textarea className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 outline-none h-32" placeholder="Estoy interesado en..." />
                  </div>
                  <Button className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold h-12">
                    Enviar Mensaje
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 bg-slate-950 border-t border-slate-900 text-center text-slate-600 text-sm">
        <p>© {new Date().getFullYear()} {companyInfo.name}. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default Home;
