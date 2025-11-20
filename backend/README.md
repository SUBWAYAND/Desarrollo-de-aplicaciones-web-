# Backend Documentation - MediApp

Este backend está estructurado siguiendo un modelo tipo "environment" con almacenamiento local en memoria.

## 📁 Estructura

\`\`\`
backend/
├── lib/
│   ├── storage.ts        # Gestor local de datos
│   ├── auth.ts          # Lógica de autenticación
│   ├── validators.ts    # Validadores de entrada
│   └── response-handler.ts # Manejo de respuestas
└── README.md            # Este archivo

app/api/
├── auth/
│   └── login/           # Endpoint de login
├── appointments/        # CRUD de citas
├── medical-histories/   # CRUD de historiales
└── profiles/           # Perfiles de pacientes y doctores
\`\`\`

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/login` - Login de usuario
  - Body: `{ email: string, password: string }`

### Citas
- `GET /api/appointments` - Listar citas (opcional: `?patientId=` o `?doctorId=`)
- `POST /api/appointments` - Crear cita
- `GET /api/appointments/[id]` - Obtener cita
- `PATCH /api/appointments/[id]` - Actualizar cita
- `DELETE /api/appointments/[id]` - Eliminar cita

### Historiales Médicos
- `GET /api/medical-histories` - Listar historiales (opcional: `?patientId=`)
- `POST /api/medical-histories` - Crear historial
- `GET /api/medical-histories/[id]` - Obtener historial
- `PATCH /api/medical-histories/[id]` - Actualizar historial
- `DELETE /api/medical-histories/[id]` - Eliminar historial

### Perfiles
- `GET /api/profiles/patient/[id]` - Obtener perfil del paciente
- `PATCH /api/profiles/patient/[id]` - Actualizar perfil del paciente
- `GET /api/profiles/doctor/[id]` - Obtener perfil del doctor
- `PATCH /api/profiles/doctor/[id]` - Actualizar perfil del doctor

## 🔐 Credenciales de Demo

**Paciente:**
- Email: `paciente@mediapp.com`
- Contraseña: `123456`

**Doctor:**
- Email: `medico@mediapp.com`
- Contraseña: `123456`

## 💾 Almacenamiento Local

El backend utiliza un sistema de almacenamiento en memoria mediante la clase `LocalStorage` en `storage.ts`. Los datos se mantienen durante la sesión actual y se reinician al recargar la aplicación.

Para persistencia permanente, considera integrar:
- Supabase
- Neon
- Firebase
- MongoDB

## 🔄 Características

- ✅ Autenticación de usuarios
- ✅ Gestión de citas (CRUD completo)
- ✅ Gestión de historiales médicos
- ✅ Perfiles de pacientes y doctores
- ✅ Validación de entrada
- ✅ Respuestas estandarizadas
- ✅ Manejo de errores robusto

## 📝 Ejemplo de Uso

### Login
\`\`\`typescript
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'paciente@mediapp.com',
    password: '123456'
  })
})
const { data } = await response.json()
console.log(data) // Usuario autenticado
\`\`\`

### Crear Cita
\`\`\`typescript
const response = await fetch('/api/appointments', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    patientId: 'p1',
    patientName: 'Juan Pérez',
    doctorId: 'd1',
    doctorName: 'Dra. María García',
    date: '2024-12-25',
    time: '10:00',
    specialty: 'Medicina General',
    notes: 'Revisión general'
  })
})
const { data } = await response.json()
