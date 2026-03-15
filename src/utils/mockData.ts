import { Product } from '../types/product';
import backpackSprayerImg from '../assets/images/backpack_sprayer.png';
import insecticideGelImg from '../assets/images/insecticide_gel.png';
import baitStationImg from '../assets/images/bait_station.png';
import respiratorMaskImg from '../assets/images/respirator_mask.png';

export const mockProducts: Product[] = [
  {
    id: 'p-001',
    name: 'Pulverizador de Mochila Industrial',
    description: 'Pulverizador de mochila de alta resistencia de 4 galones con boquilla ajustable y correas acolchadas para exterminadores profesionales.',
    price: 129.99,
    category: 'Equipamiento',
    imageUrl: backpackSprayerImg,
  },
  {
    id: 'p-002',
    name: 'Estación de Cebo para Termitas',
    description: 'Estación subterránea de monitoreo y cebo para termitas. Fácil de instalar y altamente efectiva bajo tierra.',
    price: 24.50,
    category: 'Trampas y Cebos',
    imageUrl: baitStationImg,
  },
  {
    id: 'p-003',
    name: 'Gel Insecticida Profesional',
    description: 'Gel eliminador de cucarachas y hormigas de alta atracción en un conveniente aplicador de jeringa de 30g.',
    price: 18.99,
    category: 'Químicos',
    imageUrl: insecticideGelImg,
  },
  {
    id: 'p-004',
    name: 'Repelente Ultrasónico de Roedores',
    description: 'Emisor de ondas ultrasónicas enchufable que cubre hasta 1200 pies cuadrados para alejar ratones y ratas sin químicos.',
    price: 34.00,
    category: 'Repelentes Electrónicos',
    imageUrl: baitStationImg,
  },
  {
    id: 'p-005',
    name: 'Copas Interceptoras de Chinches',
    description: 'Paquete de 8 copas interceptoras de alta resistencia para detectar y atrapar chinches antes de que lleguen al colchón.',
    price: 15.25,
    category: 'Trampas y Cebos',
    imageUrl: baitStationImg,
  },
  {
    id: 'p-006',
    name: 'Overoles Protectores con Capucha',
    description: 'Traje protector microporoso desechable diseñado para proteger contra rocíos químicos y polvo. Talla XL.',
    price: 12.00,
    category: 'Equipo de Seguridad',
    imageUrl: respiratorMaskImg,
  },
  {
    id: 'p-007',
    name: 'Traje de Protección Tyvek',
    description: 'Traje completo de cuerpo entero resistente a químicos y aerosoles, ideal para fumigaciones intensivas y control sanitario.',
    price: 45.00,
    category: 'Equipo de Seguridad',
    imageUrl: respiratorMaskImg,
  },
  {
    id: 'p-008',
    name: 'Humo Fumígeno Total',
    description: 'Bomba de humo insecticida que penetra en grietas y grietas, ideal para erradicar plagas voladoras y rastreras en interiores.',
    price: 22.50,
    category: 'Insecticidas',
    imageUrl: insecticideGelImg,
  },
  {
    id: 'p-009',
    name: 'Trampa de Pegamento para Arañas',
    description: 'Trampas adhesivas extra fuertes diseñadas para capturar arañas, ciempiés y otros insectos rastreros sin utilizar veneno.',
    price: 9.99,
    category: 'Trampas y Cebos',
    imageUrl: baitStationImg,
  },
  {
    id: 'p-010',
    name: 'Pulverizador de Mano 2L',
    description: 'Práctico pulverizador manual a presión de 2 litros, perfecto para aplicaciones precisas en jardines y áreas pequeñas.',
    price: 19.99,
    category: 'Equipamiento',
    imageUrl: backpackSprayerImg,
  },
  {
    id: 'p-011',
    name: 'Cebo Granulado para Hormigas',
    description: 'Gránulos insecticidas de acción rápida para esparcir en exteriores. Las hormigas llevan el cebo a la colonia y la destruyen.',
    price: 14.50,
    category: 'Insecticidas',
    imageUrl: insecticideGelImg,
  },
  {
    id: 'p-012',
    name: 'Gel Mata Cucarachas Premium',
    description: 'Fórmula atrayente avanzada en tubo aplicador, diseñada específicamente para eliminar cucarachas alemanas resistentes.',
    price: 21.00,
    category: 'Químicos',
    imageUrl: insecticideGelImg,
  }
];
