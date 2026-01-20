
import { Sun, Battery, Zap, Shield, Warehouse, Home, Droplet } from "lucide-react";

export const services = [
  {
    title: "Interconexión CFE",
    description: "Ideal para tarifas DAC y Comerciales. Reduce tu recibo hasta un 99%. Tu medidor girará al revés.",
    icon: <Zap className="h-10 w-10 text-yellow-500" />,
    image: "https://images.unsplash.com/photo-1655300283247-6b1924b1d152?auto=format&fit=crop&q=80"
  },
  {
    title: "Sistemas Autónomos",
    description: "Energía donde no llega CFE. Ideal para ranchos, cabañas e islas. Baterías de ciclo profundo.",
    icon: <Battery className="h-10 w-10 text-green-500" />,
    image: "https://images.unsplash.com/flagged/photo-1566838616895-de583695464e?auto=format&fit=crop&q=80"
  },
  {
    title: "Bombeo Solar",
    description: "Olvídate de la gasolina. Sistemas de bombeo de agua eficientes para agricultura y ganadería.",
    icon: <Droplet className="h-10 w-10 text-blue-500" />,
    image: "https://images.unsplash.com/photo-1726866492047-7f9516558c6e?auto=format&fit=crop&q=80"
  },
  {
    title: "Cercas Eléctricas",
    description: "Protección perimetral para tu hogar, negocio o ganado. 12,000 Volts de seguridad.",
    icon: <Shield className="h-10 w-10 text-red-500" />,
    image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80"
  }
];

export const testimonials = [
  {
    name: "Hotel Las Brisas (Ejemplo)",
    text: "Redujimos nuestros costos operativos drásticamente. El retorno de inversión fue menor a 4 años.",
    rating: 5
  },
  {
    name: "Familia Rodríguez",
    text: "Excelente servicio. Los técnicos son muy profesionales y el trámite con CFE fue transparente.",
    rating: 5
  }
];

export const companyInfo = {
  name: "WAPY Paneles Solares",
  phone: "(744) 485-6868",
  email: "direcccion@energiasolarwapy.com",
  address: "Calle Enrique el Navegante Lote 2, Col. Magallanes, Acapulco, Gro.",
  since: "2008"
};
