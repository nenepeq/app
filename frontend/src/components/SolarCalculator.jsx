
import React, { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sun, CheckCircle2, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const SolarCalculator = () => {
  const [billAmount, setBillAmount] = useState(2500);
  const [panels, setPanels] = useState(0);
  const [savings, setSavings] = useState(0);
  const [systemSize, setSystemSize] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });

  // Logic: Acapulco High Efficiency Calculation
  // Avg kWh price in DAC ~ $5.5 MXN (Conservative high estimate for savings)
  // Peak sun hours ~ 5.5
  // Panel size ~ 550W
  useEffect(() => {
    const costPerKwh = 5.2; // Tarifa DAC promedio
    const biMonthlyKwh = billAmount / costPerKwh;
    const dailyKwh = biMonthlyKwh / 60;
    
    // System size needed in kW
    // dailyKwh / peakSunHours (5.0 conservative) * efficiency loss buffer (1.2)
    const neededKw = (dailyKwh / 5.0) * 1.15;
    
    // Panel count (550W panels)
    const panelCount = Math.ceil(neededKw / 0.550);
    
    // Annual Savings (Bill * 6 bimestres * 0.95 efficiency)
    const annualSavings = (billAmount * 6) * 0.98;

    setPanels(panelCount);
    setSystemSize(neededKw.toFixed(2));
    setSavings(annualSavings.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' }));
  }, [billAmount]);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("¡Cotización enviada!", {
      description: "Un asesor experto de WAPY te contactará pronto."
    });
    setIsDialogOpen(false);
    // In real backend, this would post to API
  };

  return (
    <section id="cotizador" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 text-yellow-600 border-yellow-500">Cotizador Inteligente</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Calcula tu Ahorro Solar
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Descubre cuánto puedes dejar de pagar a CFE. Ajusta la barra según tu recibo de luz (bimestral).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Controls */}
          <div className="space-y-8">
            <Card className="border-2 border-yellow-500/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sun className="h-6 w-6 text-yellow-500" />
                  ¿Cuánto pagas de luz?
                </CardTitle>
                <CardDescription>Mueve el deslizador a tu promedio bimestral</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="text-center">
                  <span className="text-5xl font-bold text-slate-900 dark:text-white">
                    ${billAmount.toLocaleString()}
                  </span>
                  <span className="text-slate-500 ml-2">MXN / Bimestre</span>
                </div>
                
                <Slider
                  defaultValue={[2500]}
                  max={15000}
                  min={500}
                  step={100}
                  value={[billAmount]}
                  onValueChange={(value) => setBillAmount(value[0])}
                  className="py-4"
                />
                
                <div className="flex justify-between text-xs text-slate-400">
                  <span>$500</span>
                  <span>$15,000+</span>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-900 text-white p-6 rounded-xl shadow-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                Beneficios Inmediatos
              </h4>
              <ul className="space-y-2 text-blue-100 text-sm">
                <li>• Congela el precio de tu energía por 25 años.</li>
                <li>• Deduce el 100% de la inversión (ISR).</li>
                <li>• Aumenta la plusvalía de tu propiedad.</li>
              </ul>
            </div>
          </div>

          {/* Results */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 blur-3xl opacity-20 rounded-full" />
            <Card className="relative border-none shadow-2xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-yellow-400 to-orange-600" />
              <CardHeader>
                <CardTitle>Tu Sistema Ideal WAPY</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Paneles Necesarios</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{panels} <span className="text-sm text-slate-500">pzas</span></p>
                    <p className="text-xs text-slate-400 mt-1">550W Tier 1</p>
                  </div>
                  <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Potencia Total</p>
                    <p className="text-3xl font-bold text-slate-700 dark:text-slate-200">{systemSize}</p>
                    <p className="text-xs text-slate-400 mt-1">kWp Instalados</p>
                  </div>
                </div>

                <div className="text-center py-6 border-t border-b border-slate-100 dark:border-slate-700">
                  <p className="text-slate-500 mb-2">Ahorro Estimado Anual</p>
                  <p className="text-4xl md:text-5xl font-bold text-green-600 dark:text-green-400">
                    {savings}
                  </p>
                  <p className="text-sm text-slate-400 mt-2">*Retorno de inversión aprox: 3-4 años</p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="w-full bg-orange-600 hover:bg-orange-700 text-white text-lg h-14 shadow-orange-500/25 shadow-lg">
                      Solicitar Cotización Formal <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Recibe tu propuesta detallada</DialogTitle>
                      <DialogDescription>
                        Déjanos tus datos para enviarte una cotización técnica formal basada en este cálculo.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre Completo</Label>
                        <Input 
                          id="name" 
                          placeholder="Juan Pérez" 
                          required 
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono / WhatsApp</Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          placeholder="(744) 123 4567" 
                          required 
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Correo Electrónico</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="juan@ejemplo.com" 
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                        Enviar Solicitud
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
