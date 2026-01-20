
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  const scrollToCalculator = () => {
    const element = document.getElementById('cotizador');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/flagged/photo-1566838616895-de583695464e?auto=format&fit=crop&q=80" 
          alt="Paneles Solares en Acapulco" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
      </div>

      <div className="container relative z-10 mx-auto px-4 pt-20">
        <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center rounded-full border border-yellow-500/50 bg-yellow-500/10 px-3 py-1 text-sm font-medium text-yellow-400 backdrop-blur-sm">
            ⚡ Líderes en Acapulco desde 2008
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Transforma el Sol de <br/>
            <span className="text-yellow-400">Acapulco</span> en Ahorro
          </h1>
          
          <p className="text-xl text-slate-200 max-w-2xl leading-relaxed">
            Deja de pagar recibos excesivos a CFE. Instalamos sistemas solares certificados por FIDE que reducen tu facturación hasta un 99%.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              size="lg" 
              onClick={scrollToCalculator}
              className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold text-lg h-14 px-8"
            >
              Cotizar Mi Ahorro
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 text-lg h-14 px-8"
              onClick={() => window.open('https://wa.me/527444856868', '_blank')}
            >
              Contactar Experto
            </Button>
          </div>
          
          <div className="pt-8 flex items-center gap-8 text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              Certificados FIDE
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              Garantía de 25 años
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              Soporte Local
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
