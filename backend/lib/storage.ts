// Simulates a database with JSON-like structure

interface StorageData {
  users: Record<string, any>
  appointments: Record<string, any>
  medicalHistories: Record<string, any>
  patientProfiles: Record<string, any>
  doctorProfiles: Record<string, any>
}

class LocalStorage {
  private data: StorageData = {
    users: {
      "paciente@mediapp.com": {
        password: "123456",
        user: {
          id: "p1",
          name: "Juan Pérez",
          email: "paciente@mediapp.com",
          role: "patient",
          document: "123456789",
          phone: "+34 666 777 888",
        },
      },
      "medico@mediapp.com": {
        password: "123456",
        user: {
          id: "d1",
          name: "Dra. María García",
          email: "medico@mediapp.com",
          role: "doctor",
          specialty: "Medicina General",
          licenseNumber: "LIC-2024-001",
          phone: "+34 912 345 678",
        },
      },
    },
    appointments: {
      apt1: {
        id: "apt1",
        patientId: "p1",
        patientName: "Juan Pérez",
        doctorId: "d1",
        doctorName: "Dra. María García",
        date: "2024-12-20",
        time: "10:00",
        specialty: "Medicina General",
        status: "scheduled",
        notes: "Revisión de hipertensión",
      },
      apt2: {
        id: "apt2",
        patientId: "p1",
        patientName: "Juan Pérez",
        doctorId: "d1",
        doctorName: "Dra. María García",
        date: "2024-12-15",
        time: "14:30",
        specialty: "Medicina General",
        status: "completed",
        notes: "Consulta general",
      },
    },
    medicalHistories: {
      mh1: {
        id: "mh1",
        patientId: "p1",
        patientName: "Juan Pérez",
        diagnosis: "Hipertensión",
        treatment: "Lisinopril 10mg diarios",
        notes: "Paciente estable, seguimiento en 3 meses",
        date: "2024-12-15",
        doctorId: "d1",
        doctorName: "Dra. María García",
      },
    },
    patientProfiles: {
      p1: {
        id: "p1",
        name: "Juan Pérez",
        email: "paciente@mediapp.com",
        document: "123456789",
        phone: "+34 666 777 888",
        birthDate: "1990-05-15",
        bloodType: "O+",
        emergencyContact: "+34 666 777 889",
      },
    },
    doctorProfiles: {
      d1: {
        id: "d1",
        name: "Dra. María García",
        email: "medico@mediapp.com",
        specialty: "Medicina General",
        licenseNumber: "LIC-2024-001",
        phone: "+34 912 345 678",
        bio: "Especialista en medicina general con 15 años de experiencia",
        consultationFee: 50,
      },
    },
  }

  // Get all items from a collection
  getAll(collection: keyof StorageData) {
    return Object.values(this.data[collection])
  }

  // Get single item by ID
  getById(collection: keyof StorageData, id: string) {
    return this.data[collection][id] || null
  }

  // Create new item
  create(collection: keyof StorageData, id: string, item: any) {
    this.data[collection][id] = item
    return item
  }

  // Update existing item
  update(collection: keyof StorageData, id: string, updates: any) {
    if (!this.data[collection][id]) {
      throw new Error(`Item with id ${id} not found in ${collection}`)
    }
    this.data[collection][id] = { ...this.data[collection][id], ...updates }
    return this.data[collection][id]
  }

  // Delete item
  delete(collection: keyof StorageData, id: string) {
    if (!this.data[collection][id]) {
      throw new Error(`Item with id ${id} not found in ${collection}`)
    }
    delete this.data[collection][id]
  }

  // Query items by property
  query(collection: keyof StorageData, filter: (item: any) => boolean) {
    return Object.values(this.data[collection]).filter(filter)
  }

  // Get entire data (useful for debugging)
  getAllData() {
    return this.data
  }
}

// Singleton instance
let storageInstance: LocalStorage | null = null

export function getStorage(): LocalStorage {
  if (!storageInstance) {
    storageInstance = new LocalStorage()
  }
  return storageInstance
}
