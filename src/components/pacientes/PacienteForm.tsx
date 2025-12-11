'use client';

import { useState } from 'react';
import { NuevoPacienteData, TipoCarnet, TIPOS_CARNET_CONFIG } from '@/types';
import { Button, Input } from '@/components/ui';
import FotoUpload from './FotoUpload';

interface PacienteFormProps {
  onSubmit: (data: NuevoPacienteData) => Promise<void>;
  isLoading?: boolean;
}

interface FormErrors {
  cedula?: string;
  nombre?: string;
  apellidos?: string;
  email?: string;
}

export default function PacienteForm({ onSubmit, isLoading }: PacienteFormProps) {
  const [formData, setFormData] = useState<NuevoPacienteData>({
    cedula: '',
    nombre: '',
    apellidos: '',
    telefono: '',
    direccion: '',
    email: '',
    tipoCarnet: 'verde',
    foto: undefined
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.cedula.trim()) {
      newErrors.cedula = 'La cédula es requerida';
    } else if (!/^\d{1,2}-\d{3,4}-\d{4}$/.test(formData.cedula)) {
      newErrors.cedula = 'Formato inválido. Ejemplo: 8-888-1234';
    }

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.apellidos.trim()) {
      newErrors.apellidos = 'Los apellidos son requeridos';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    await onSubmit(formData);
  };

  const handleChange = (field: keyof NuevoPacienteData, value: string | undefined) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpiar error del campo al modificar
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Datos personales */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Datos Personales</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Cédula"
            placeholder="8-888-1234"
            value={formData.cedula}
            onChange={(e) => handleChange('cedula', e.target.value)}
            error={errors.cedula}
            required
          />

          <Input
            label="Nombre"
            placeholder="Juan"
            value={formData.nombre}
            onChange={(e) => handleChange('nombre', e.target.value)}
            error={errors.nombre}
            required
          />

          <Input
            label="Apellidos"
            placeholder="Pérez Martínez"
            value={formData.apellidos}
            onChange={(e) => handleChange('apellidos', e.target.value)}
            error={errors.apellidos}
            required
          />

          <Input
            label="Teléfono"
            placeholder="6789-1234"
            type="tel"
            value={formData.telefono || ''}
            onChange={(e) => handleChange('telefono', e.target.value)}
          />

          <Input
            label="Correo Electrónico"
            placeholder="correo@ejemplo.com"
            type="email"
            value={formData.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            error={errors.email}
          />

          <Input
            label="Dirección"
            placeholder="Calle 50, Ciudad de Panamá"
            value={formData.direccion || ''}
            onChange={(e) => handleChange('direccion', e.target.value)}
          />
        </div>
      </div>

      {/* Tipo de carnet */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tipo de Carnet</h3>

        <div className="grid grid-cols-2 gap-4">
          {(Object.keys(TIPOS_CARNET_CONFIG) as TipoCarnet[]).map((tipo) => {
            const config = TIPOS_CARNET_CONFIG[tipo];
            const isSelected = formData.tipoCarnet === tipo;

            return (
              <button
                key={tipo}
                type="button"
                onClick={() => handleChange('tipoCarnet', tipo)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full ${
                      tipo === 'verde' ? 'bg-green-500' : 'bg-gray-200 border border-gray-300'
                    }`}
                  />
                  <div>
                    <p className="font-medium text-gray-900">{config.label}</p>
                    <p className="text-sm text-gray-500">
                      Validez: {config.validezAnios} años
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Foto */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <FotoUpload
          value={formData.foto}
          onChange={(foto) => handleChange('foto', foto)}
        />
      </div>

      {/* Botones */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" disabled={isLoading}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isLoading}>
          Registrar Paciente
        </Button>
      </div>
    </form>
  );
}
