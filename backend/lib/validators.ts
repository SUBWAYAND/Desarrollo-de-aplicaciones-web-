export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePassword(password: string): boolean {
  return password.length >= 6
}

export function validateAppointment(data: any) {
  const errors: string[] = []

  if (!data.date) errors.push("La fecha es requerida")
  if (!data.time) errors.push("La hora es requerida")
  if (!data.patientId) errors.push("El ID del paciente es requerido")
  if (!data.doctorId) errors.push("El ID del doctor es requerido")

  return {
    isValid: errors.length === 0,
    errors,
  }
}

export function validateMedicalHistory(data: any) {
  const errors: string[] = []

  if (!data.diagnosis) errors.push("El diagnóstico es requerido")
  if (!data.treatment) errors.push("El tratamiento es requerido")
  if (!data.patientId) errors.push("El ID del paciente es requerido")

  return {
    isValid: errors.length === 0,
    errors,
  }
}
