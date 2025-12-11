'use client';

import { QRCodeSVG } from 'qrcode.react';
import { QRData } from '@/types';

interface QRGeneratorProps {
  data: QRData;
  size?: number;
}

export default function QRGenerator({ data, size = 100 }: QRGeneratorProps) {
  // Usar solo la URL de verificación para el QR
  // Esto hace que el QR sea escaneable por cualquier app de QR
  const qrValue = data.verificacion;

  return (
    <div className="inline-block p-2 bg-white rounded">
      <QRCodeSVG
        value={qrValue}
        size={size}
        level="M"
        includeMargin={false}
      />
    </div>
  );
}

// Función para generar el hash de verificación
export function generarHashVerificacion(
  pacienteId: string,
  cedula: string,
  fechaEmision: string
): string {
  // En producción, esto sería un hash criptográfico real
  const datos = `${pacienteId}-${cedula}-${fechaEmision}`;
  let hash = 0;
  for (let i = 0; i < datos.length; i++) {
    const char = datos.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).toUpperCase().padStart(8, '0');
}
