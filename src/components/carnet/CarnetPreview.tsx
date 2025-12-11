'use client';

import Image from 'next/image';
import { CarnetData, QRData, TipoCarnet } from '@/types';
import QRGenerator, { generarHashVerificacion } from './QRGenerator';
import { formatDate } from '@/lib/utils';

interface CarnetPreviewProps {
  data: CarnetData;
  forPrint?: boolean;
}

export default function CarnetPreview({ data, forPrint = false }: CarnetPreviewProps) {
  const fechaEmisionStr = formatDate(data.fechaEmision);
  const fechaVencimientoStr = formatDate(data.fechaVencimiento);

  // Generar hash de verificación
  const hash = generarHashVerificacion(
    data.pacienteId,
    data.cedula,
    data.fechaEmision.toISOString().split('T')[0]
  );

  // Generar URL de verificación
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://medisys-carnet.web.app';
  const verificacionUrl = `${baseUrl}/verificar?id=${data.pacienteId}&hash=${hash}`;

  // Generar datos del QR (solo la URL)
  const qrData: QRData = {
    verificacion: verificacionUrl,
    id: data.pacienteId,
    cedula: data.cedula,
    nombre: `${data.nombre} ${data.apellidos}`,
    tipo: data.tipoCarnet,
    emision: data.fechaEmision.toISOString().split('T')[0],
    vencimiento: data.fechaVencimiento.toISOString().split('T')[0],
    hash: hash
  };

  const isVerde = data.tipoCarnet === 'verde';
  const colorClase = isVerde ? 'bg-green-500' : 'bg-gray-200';
  const borderColorClase = isVerde ? 'border-green-500' : 'border-gray-300';

  return (
    <div
      className={`w-full max-w-[400px] bg-white rounded-lg shadow-lg overflow-hidden border-2 ${borderColorClase} ${forPrint ? '' : 'mx-auto'}`}
      id="carnet-preview"
    >
      {/* Header */}
      <div className="bg-blue-800 text-white p-4">
        <div className="flex items-center gap-3">
          {/* Logo MINSA */}
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-1">
            <Image
              src="/logo.png"
              alt="Logo MINSA"
              width={48}
              height={48}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-xs opacity-80">REPÚBLICA DE PANAMÁ</p>
            <p className="font-bold text-sm">MINISTERIO DE SALUD</p>
            <p className="text-xs opacity-80">MINSA</p>
          </div>
        </div>
      </div>

      {/* Título */}
      <div className="bg-blue-700 text-white text-center py-2">
        <h2 className="font-bold text-sm tracking-wide">CARNET DE MANIPULADOR DE ALIMENTOS</h2>
      </div>

      {/* Contenido principal */}
      <div className="p-5">
        <div className="flex gap-5">
          {/* Foto */}
          <div className="flex-shrink-0">
            {data.foto ? (
              <img
                src={data.foto}
                alt="Foto del titular"
                className="w-28 h-36 object-cover rounded border-2 border-gray-300"
              />
            ) : (
              <div className="w-28 h-36 bg-gray-100 rounded border-2 border-gray-300 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            )}
          </div>

          {/* Datos */}
          <div className="flex-1 space-y-3">
            <div>
              <p className="text-xs text-gray-500 uppercase">Nombre</p>
              <p className="font-semibold text-gray-900">{data.nombre}</p>
              <p className="font-semibold text-gray-900">{data.apellidos}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Cédula</p>
              <p className="font-semibold text-gray-900">{data.cedula}</p>
            </div>
          </div>
        </div>

        {/* Fechas y QR */}
        <div className="mt-5 flex items-end justify-between">
          <div className="space-y-2">
            <div>
              <p className="text-xs text-gray-500 uppercase">Fecha de Emisión</p>
              <p className="font-medium text-gray-900">{fechaEmisionStr}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Fecha de Vencimiento</p>
              <p className="font-medium text-red-600">{fechaVencimientoStr}</p>
            </div>
          </div>

          {/* QR */}
          <div className="text-center">
            <QRGenerator data={qrData} size={80} />
            <p className="text-xs text-gray-400 mt-1">Verificación</p>
          </div>
        </div>

        {/* Firma/Sello */}
        <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between">
          <div className="text-center">
            <div className="w-24 h-8 border-b border-gray-400"></div>
            <p className="text-xs text-gray-500 mt-1">Firma Autorizada</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center">
              <p className="text-xs text-gray-400">SELLO</p>
            </div>
          </div>
        </div>
      </div>

      {/* Franja de color (tipo de carnet) */}
      <div className={`h-4 ${colorClase}`}></div>

      {/* Footer con tipo */}
      <div className="bg-gray-100 px-4 py-2 flex items-center justify-between">
        <p className="text-xs text-gray-500">
          ID: {data.pacienteId}
        </p>
        <p className={`text-xs font-semibold ${isVerde ? 'text-green-700' : 'text-gray-600'}`}>
          {isVerde ? 'CARNET VERDE' : 'CARNET BLANCO'}
        </p>
      </div>
    </div>
  );
}
