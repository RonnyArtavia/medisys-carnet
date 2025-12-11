'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { DashboardLayout } from '@/components/layout';
import { usePacientes } from '@/context/PacientesContext';
import { useAuth } from '@/context/AuthContext';
import { CarnetPreview } from '@/components/carnet';
import { Button } from '@/components/ui';
import { CarnetData, TIPOS_CARNET_CONFIG } from '@/types';

function GenerarCarnetContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { usuario } = useAuth();
  const { getPacienteById, actualizarEstado, actualizarPaciente } = usePacientes();
  const carnetRef = useRef<HTMLDivElement>(null);

  const id = searchParams.get('id');
  const paciente = id ? getPacienteById(id) : null;

  const [isGenerating, setIsGenerating] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  // Validate paciente on mount/change
  useEffect(() => {
    if (!id || !paciente || paciente.estado !== 'aprobado') {
      // Component will render error state below
    }
  }, [id, paciente]);

  if (!id || !paciente || paciente.estado !== 'aprobado') {
    return (
      <DashboardLayout allowedRoles={['medico']}>
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {!id || !paciente ? 'Paciente no encontrado' : 'Paciente no aprobado'}
          </h2>
          <p className="text-gray-600 mb-4">
            {!id || !paciente
              ? 'El paciente que busca no existe.'
              : 'El paciente debe estar aprobado para generar el carnet.'}
          </p>
          <Link href="/medico">
            <Button>Volver al dashboard</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const tipoConfig = TIPOS_CARNET_CONFIG[paciente.tipoCarnet];

  // Calcular fechas
  const fechaEmision = new Date();
  const fechaVencimiento = new Date();
  fechaVencimiento.setFullYear(fechaVencimiento.getFullYear() + tipoConfig.validezAnios);

  const carnetData: CarnetData = {
    pacienteId: paciente.id,
    nombre: paciente.nombre,
    apellidos: paciente.apellidos,
    cedula: paciente.cedula,
    tipoCarnet: paciente.tipoCarnet,
    foto: paciente.foto,
    fechaEmision,
    fechaVencimiento
  };

  const handleGenerarPDF = async () => {
    if (!carnetRef.current) return;

    setIsGenerating(true);

    try {
      // Esperar un momento para asegurar que todo esté renderizado
      await new Promise(resolve => setTimeout(resolve, 100));

      const canvas = await html2canvas(carnetRef.current, {
        scale: 3, // Mayor resolución
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: carnetRef.current.scrollWidth,
        windowHeight: carnetRef.current.scrollHeight,
        onclone: (clonedDoc) => {
          // Asegurar que el elemento clonado tenga el tamaño correcto
          const clonedElement = clonedDoc.getElementById('carnet-preview');
          if (clonedElement) {
            clonedElement.style.transform = 'scale(1)';

            // Convertir colores lab() a valores soportados
            const allElements = clonedElement.querySelectorAll('*');
            allElements.forEach((el) => {
              const element = el as HTMLElement;
              const computedStyle = window.getComputedStyle(element);

              // Convertir color de texto
              if (computedStyle.color) {
                element.style.color = computedStyle.color;
              }

              // Convertir color de fondo
              if (computedStyle.backgroundColor) {
                element.style.backgroundColor = computedStyle.backgroundColor;
              }

              // Convertir color de borde
              if (computedStyle.borderColor) {
                element.style.borderColor = computedStyle.borderColor;
              }
            });
          }
        }
      });

      const imgData = canvas.toDataURL('image/png', 1.0);

      // Calcular dimensiones proporcionales para el PDF
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = imgHeight / imgWidth;

      const pdfWidth = 100; // mm
      const pdfHeight = pdfWidth * ratio;

      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
        unit: 'mm',
        format: [pdfWidth + 10, pdfHeight + 10]
      });

      pdf.addImage(imgData, 'PNG', 5, 5, pdfWidth, pdfHeight);
      pdf.save(`carnet-${paciente.cedula}.pdf`);
    } catch (error) {
      console.error('Error generando PDF:', error);
      alert(`Error al generar el PDF: ${error instanceof Error ? error.message : 'Intente nuevamente'}`);
    }

    setIsGenerating(false);
  };

  const handleImprimir = () => {
    setIsPrinting(true);

    // Crear una ventana de impresión con solo el carnet
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Por favor permita ventanas emergentes para imprimir');
      setIsPrinting(false);
      return;
    }

    const carnetHTML = carnetRef.current?.outerHTML || '';

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Carnet - ${paciente.cedula}</title>
        <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
        <style>
          @media print {
            body { margin: 0; padding: 20px; }
            @page { margin: 10mm; }
          }
        </style>
      </head>
      <body>
        ${carnetHTML}
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
              window.close();
            }, 500);
          };
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
    setIsPrinting(false);
  };

  const handleMarcarCompletado = async () => {
    if (!usuario) return;

    setIsCompleting(true);

    await new Promise(resolve => setTimeout(resolve, 300));

    // Guardar las fechas del carnet en el paciente
    actualizarPaciente(paciente.id, {
      fechaEmisionCarnet: fechaEmision,
      fechaVencimientoCarnet: fechaVencimiento
    });

    // Actualizar estado a completado
    actualizarEstado(
      paciente.id,
      'completado',
      usuario.id,
      usuario.nombre,
      'Carnet impreso y entregado al paciente'
    );

    setIsCompleting(false);
    router.push('/medico');
  };

  return (
    <DashboardLayout allowedRoles={['medico']}>
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link href="/medico" className="text-gray-500 hover:text-gray-700">
              Dashboard
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link href={`/medico/paciente-detalle?id=${paciente.id}`} className="text-gray-500 hover:text-gray-700">
              {paciente.cedula}
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-900 font-medium">Generar Carnet</li>
        </ol>
      </nav>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Generar Carnet</h1>
        <p className="text-gray-600 mt-1">
          {paciente.nombre} {paciente.apellidos} - {paciente.cedula}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Preview del carnet */}
        <div>
          <div className="bg-gray-100 rounded-xl p-8">
            <h2 className="font-semibold text-gray-900 mb-4 text-center">Vista Previa del Carnet</h2>
            <div ref={carnetRef}>
              <CarnetPreview data={carnetData} />
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="space-y-6">
          {/* Info del carnet */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Información del Carnet</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Tipo de Carnet:</span>
                <span className={`font-medium ${tipoConfig.color}`}>{tipoConfig.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Validez:</span>
                <span className="font-medium">{tipoConfig.validezAnios} años</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fecha de Emisión:</span>
                <span className="font-medium">{fechaEmision.toLocaleDateString('es-PA')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fecha de Vencimiento:</span>
                <span className="font-medium text-red-600">{fechaVencimiento.toLocaleDateString('es-PA')}</span>
              </div>
            </div>
          </div>

          {/* Acciones de generación */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Acciones</h2>

            <div className="space-y-3">
              <Button
                className="w-full"
                onClick={handleGenerarPDF}
                isLoading={isGenerating}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Descargar PDF
              </Button>

              <Button
                variant="outline"
                className="w-full"
                onClick={handleImprimir}
                isLoading={isPrinting}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Imprimir
              </Button>
            </div>
          </div>

          {/* Finalizar */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h2 className="font-semibold text-green-900 mb-2">Finalizar Trámite</h2>
            <p className="text-sm text-green-700 mb-4">
              Una vez impreso y entregado el carnet al paciente, marque el trámite como completado.
            </p>

            <Button
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={handleMarcarCompletado}
              isLoading={isCompleting}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Marcar como Completado
            </Button>
          </div>

          {/* Volver */}
          <Link href={`/medico/paciente-detalle?id=${paciente.id}`}>
            <Button variant="outline" className="w-full">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al Detalle
            </Button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default function GenerarCarnetPage() {
  return (
    <Suspense fallback={
      <DashboardLayout allowedRoles={['medico']}>
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </DashboardLayout>
    }>
      <GenerarCarnetContent />
    </Suspense>
  );
}
