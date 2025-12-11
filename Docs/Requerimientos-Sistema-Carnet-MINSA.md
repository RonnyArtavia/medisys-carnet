# Documento de Requerimientos Técnicos
## Sistema de Emisión de Carnet de Manipulador de Alimentos - MINSA

**Versión:** 1.0 (Prototipo)
**Fecha:** 11 de diciembre de 2025
**Estado:** Implementado

---

## 1. Resumen Ejecutivo

Sistema web prototipo para gestionar la **fase final** del proceso de emisión del Carnet de Manipulador de Alimentos del Ministerio de Salud (MINSA) de Panamá.

### Alcance del Prototipo
- Datos en memoria (sin base de datos)
- Autenticación simulada
- Ejecución local únicamente

### Objetivos del Sistema
1. Mostrar pacientes listos para finalización del trámite
2. Permitir al asistente actualizar estados
3. Permitir al médico aprobar la impresión
4. Generar e imprimir el carnet
5. Marcar el trámite como completado

---

## 2. Stack Tecnológico

| Componente | Tecnología | Versión |
|------------|------------|---------|
| Framework | Next.js | 16.0.9 |
| UI Library | React | 19.2.1 |
| Lenguaje | TypeScript | 5.x |
| Estilos | Tailwind CSS | 4.x |
| Generación PDF | jspdf + html2canvas | Latest |
| Código QR | qrcode.react | Latest |
| Estado Global | React Context API | - |

---

## 3. Roles del Sistema

### 3.1 Asistente
| Función | Descripción |
|---------|-------------|
| Ver lista de pacientes | Acceso completo a todos los pacientes |
| Filtrar por estado | Búsqueda y filtros avanzados |
| Registrar pacientes | Crear nuevos trámites |
| Actualizar estado | Cambiar estado del proceso |
| Marcar como Finalizado | Enviar al médico para aprobación |
| Agregar observaciones | Notas internas del trámite |

### 3.2 Médico
| Función | Descripción |
|---------|-------------|
| Ver pacientes finalizados | Solo pacientes listos para aprobación |
| Ver detalle completo | Información completa del paciente |
| Aprobar/Rechazar | Decisión sobre emisión del carnet |
| Generar carnet | Crear PDF e imprimir |
| Cerrar trámite | Marcar como completado |

---

## 4. Estados del Proceso

| Estado | Código | Descripción | Color |
|--------|--------|-------------|-------|
| En Proceso | `en_proceso` | Trámite siendo procesado | Azul |
| Pendiente | `pendiente` | Esperando documentación | Amarillo |
| Cancelado | `cancelado` | Trámite cancelado | Rojo |
| Finalizado | `finalizado` | Listo para aprobación médica | Púrpura |
| Aprobado | `aprobado` | Aprobado, pendiente impresión | Esmeralda |
| Completado | `completado` | Carnet impreso y entregado | Verde |

### Diagrama de Transiciones
```
[En proceso] → [Pendiente] → [Finalizado] → [Aprobado] → [Completado]
      │             │              │              │
      └─────────────┴──────────────┴──────────────┘
                         ↓
                   [Cancelado]
```

### Permisos por Rol
- **Asistente:** En proceso, Pendiente, Cancelado, Finalizado
- **Médico:** Aprobado, Completado, Pendiente (rechazo)

---

## 5. Modelo de Datos

### 5.1 Paciente
```typescript
interface Paciente {
  id: string;                    // ID único interno
  cedula: string;                // Cédula o pasaporte
  nombre: string;                // Nombre
  apellidos: string;             // Apellidos
  telefono?: string;             // Teléfono (opcional)
  direccion?: string;            // Dirección (opcional)
  email?: string;                // Correo electrónico (opcional)
  tipoCarnet: 'blanco' | 'verde'; // Tipo de carnet
  foto?: string;                 // Foto en base64
  estado: EstadoPaciente;        // Estado actual
  fechaIngreso: Date;            // Fecha de registro
  fechaActualizacion: Date;      // Última modificación
  historial: HistorialCambio[];  // Auditoría de cambios
  observaciones?: string;        // Notas internas
}
```

### 5.2 Historial de Cambios (Auditoría)
```typescript
interface HistorialCambio {
  id: string;                          // ID del registro
  fecha: Date;                         // Fecha y hora
  usuarioId: string;                   // ID del usuario
  usuarioNombre: string;               // Nombre del usuario
  estadoAnterior: EstadoPaciente | null; // Estado previo
  estadoNuevo: EstadoPaciente;         // Nuevo estado
  observacion?: string;                // Motivo del cambio
}
```

### 5.3 Usuario del Sistema
```typescript
interface UsuarioSistema {
  id: string;
  email: string;
  nombre: string;
  rol: 'asistente' | 'medico';
  activo: boolean;
}
```

### 5.4 Datos del Carnet
```typescript
interface CarnetData {
  pacienteId: string;
  nombre: string;
  apellidos: string;
  cedula: string;
  tipoCarnet: 'blanco' | 'verde';
  foto?: string;
  fechaEmision: Date;
  fechaVencimiento: Date;  // Emisión + 2 años
}
```

### 5.5 Datos del Código QR
```typescript
interface QRData {
  verificacion: string;   // URL de verificación
  id: string;             // ID del paciente
  cedula: string;         // Cédula
  nombre: string;         // Nombre completo
  tipo: 'blanco' | 'verde';
  emision: string;        // Fecha ISO
  vencimiento: string;    // Fecha ISO
  hash: string;           // Hash de verificación
}
```

---

## 6. Estructura de Archivos Implementados

```
src/
├── app/
│   ├── layout.tsx                         # Layout principal
│   ├── page.tsx                           # Redirect a login
│   ├── providers.tsx                      # Providers de contexto
│   ├── login/
│   │   └── page.tsx                       # Página de login
│   ├── asistente/
│   │   ├── page.tsx                       # Dashboard asistente
│   │   └── pacientes/
│   │       ├── page.tsx                   # Lista de pacientes
│   │       ├── nuevo/
│   │       │   └── page.tsx               # Registro de paciente
│   │       └── [id]/
│   │           └── page.tsx               # Detalle paciente
│   └── medico/
│       ├── page.tsx                       # Dashboard médico
│       └── pacientes/
│           └── [id]/
│               ├── page.tsx               # Detalle y aprobación
│               └── carnet/
│                   └── page.tsx           # Generador de carnet
├── components/
│   ├── ui/                                # Componentes base
│   ├── layout/
│   │   ├── Sidebar.tsx                    # Navegación lateral
│   │   ├── RoleGuard.tsx                  # Protección de rutas
│   │   ├── DashboardLayout.tsx            # Layout con sidebar
│   │   └── index.ts
│   ├── pacientes/
│   │   ├── EstadoBadge.tsx                # Badge de estado
│   │   ├── PacienteCard.tsx               # Tarjeta de paciente
│   │   ├── PacienteForm.tsx               # Formulario de registro
│   │   ├── FiltrosPanel.tsx               # Panel de filtros
│   │   ├── HistorialCambios.tsx           # Timeline de auditoría
│   │   ├── FotoUpload.tsx                 # Carga de foto
│   │   └── index.ts
│   └── carnet/
│       ├── QRGenerator.tsx                # Generador de QR
│       ├── CarnetPreview.tsx              # Vista previa del carnet
│       └── index.ts
├── context/
│   ├── AuthContext.tsx                    # Autenticación simulada
│   └── PacientesContext.tsx               # Estado de pacientes
├── data/
│   ├── mockPacientes.ts                   # Datos de ejemplo
│   └── mockUsuarios.ts                    # Usuarios simulados
├── types/
│   └── index.ts                           # Definiciones TypeScript
└── lib/
    └── utils.ts                           # Utilidades
```

---

## 7. Funcionalidades Implementadas

### 7.1 Módulo de Autenticación
- [x] Login con selección de rol
- [x] Usuario prellenado según rol
- [x] Redirección automática
- [x] Protección de rutas por rol
- [x] Cierre de sesión

### 7.2 Módulo Asistente
- [x] Dashboard con estadísticas por estado
- [x] Lista de pacientes con filtros
- [x] Búsqueda por nombre/cédula
- [x] Registro de nuevo paciente
- [x] Carga de foto (base64)
- [x] Selección de tipo de carnet
- [x] Cambio de estado con observaciones
- [x] Visualización de historial
- [x] Importación simulada de pacientes

### 7.3 Módulo Médico
- [x] Dashboard con pacientes finalizados
- [x] Vista de pacientes aprobados pendientes
- [x] Detalle completo del paciente
- [x] Aprobación de emisión
- [x] Rechazo con motivo
- [x] Generación de carnet

### 7.4 Generador de Carnet
- [x] Vista previa del carnet
- [x] Plantilla con diseño MINSA
- [x] Foto del paciente
- [x] Datos personales
- [x] Fechas de emisión y vencimiento
- [x] Código QR con datos de verificación
- [x] Franja de color según tipo
- [x] Descarga en PDF
- [x] Impresión directa
- [x] Marcado como completado

### 7.5 Auditoría
- [x] Registro de cada cambio de estado
- [x] Usuario que realizó el cambio
- [x] Fecha y hora del cambio
- [x] Estado anterior y nuevo
- [x] Observaciones del cambio
- [x] Visualización como timeline

---

## 8. Diseño del Carnet

```
┌─────────────────────────────────────────┐
│  [LOGO MINSA]     REPÚBLICA DE PANAMÁ   │
│         MINISTERIO DE SALUD             │
│─────────────────────────────────────────│
│      CARNET DE MANIPULADOR DE ALIMENTOS │
│                                         │
│  ┌─────────┐   Nombre: ____________     │
│  │  FOTO   │   Apellidos: _________     │
│  │  3x4    │   Cédula: ____________     │
│  └─────────┘                            │
│                                         │
│  Emisión:     __/__/____                │
│  Vencimiento: __/__/____                │
│                                         │
│  ┌─────────┐   ┌──────────────┐         │
│  │   QR    │   │ Firma/Sello  │         │
│  └─────────┘   └──────────────┘         │
│                                         │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│  (Franja de color: BLANCO o VERDE)      │
│                                         │
│  ID: PAC-XXX          CARNET VERDE      │
└─────────────────────────────────────────┘
```

### Tipos de Carnet
| Tipo | Color Franja | Validez |
|------|--------------|---------|
| Blanco | Gris claro | 2 años |
| Verde | Verde | 2 años |

---

## 9. Código QR - Contenido

El código QR contiene un JSON con los siguientes datos:

```json
{
  "verificacion": "https://minsa.gob.pa/verificar",
  "id": "PAC-001",
  "cedula": "8-888-8888",
  "nombre": "Juan Pérez Martínez",
  "tipo": "verde",
  "emision": "2025-12-11",
  "vencimiento": "2027-12-11",
  "hash": "A1B2C3D4"
}
```

---

## 10. Rutas de la Aplicación

| Ruta | Rol | Descripción |
|------|-----|-------------|
| `/` | - | Redirect según autenticación |
| `/login` | - | Página de inicio de sesión |
| `/asistente` | Asistente | Dashboard del asistente |
| `/asistente/pacientes` | Asistente | Lista de pacientes |
| `/asistente/pacientes/nuevo` | Asistente | Registro de paciente |
| `/asistente/pacientes/[id]` | Asistente | Detalle del paciente |
| `/medico` | Médico | Dashboard del médico |
| `/medico/pacientes/[id]` | Médico | Detalle y aprobación |
| `/medico/pacientes/[id]/carnet` | Médico | Generación de carnet |

---

## 11. Instrucciones de Ejecución

### Requisitos
- Node.js 18+
- npm o yarn

### Instalación
```bash
# Clonar e instalar dependencias
npm install
```

### Ejecución
```bash
# Modo desarrollo
npm run dev

# Abrir en navegador
http://localhost:3000
```

### Build de Producción
```bash
npm run build
npm start
```

---

## 12. Flujo de Prueba Recomendado

### Flujo Asistente
1. Ingresar como **Asistente**
2. Ver dashboard con estadísticas
3. Ir a "Pacientes" → Ver lista existente
4. Crear nuevo paciente con foto
5. Cambiar estado a "Pendiente"
6. Cambiar estado a "Finalizado"
7. Cerrar sesión

### Flujo Médico
1. Ingresar como **Médico**
2. Ver pacientes finalizados
3. Seleccionar un paciente
4. Revisar información y historial
5. Aprobar emisión
6. Generar carnet
7. Descargar PDF o imprimir
8. Marcar como completado

---

## 13. Datos de Prueba Incluidos

### Usuarios
| Email | Rol | Nombre |
|-------|-----|--------|
| asistente@minsa.gob.pa | Asistente | María González |
| medico@minsa.gob.pa | Médico | Dr. Carlos Rodríguez |

### Pacientes de Ejemplo
- 10 pacientes en diferentes estados
- Incluye historial de cambios
- Diversos tipos de carnet

---

## 14. Mejoras para Versión de Producción

### Base de Datos
- [ ] Implementar Prisma con PostgreSQL
- [ ] Migraciones de esquema
- [ ] Índices para búsquedas

### Autenticación
- [ ] NextAuth.js con JWT
- [ ] Gestión de usuarios
- [ ] Recuperación de contraseña

### Funcionalidades Adicionales
- [ ] Notificaciones por email
- [ ] Reportes y estadísticas
- [ ] Exportación de datos
- [ ] Verificación pública de carnets
- [ ] Firma digital real

### Infraestructura
- [ ] Despliegue en Vercel/AWS
- [ ] CDN para imágenes
- [ ] Backups automáticos
- [ ] Logs y monitoreo

---

## 15. Contacto y Soporte

**Ministerio de Salud de Panamá - MINSA**
Sistema de Carnet de Manipulador de Alimentos

---

*Documento generado automáticamente - Versión Prototipo*
