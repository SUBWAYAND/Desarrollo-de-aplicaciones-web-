import { getStorage } from "@/backend/lib/storage"
import { validateAppointment } from "@/backend/lib/validators"
import { successResponse, errorResponse } from "@/backend/lib/response-handler"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get("patientId")
    const doctorId = searchParams.get("doctorId")

    const storage = getStorage()
    let appointments = storage.getAll("appointments")

    if (patientId) {
      appointments = appointments.filter((apt) => apt.patientId === patientId)
    }

    if (doctorId) {
      appointments = appointments.filter((apt) => apt.doctorId === doctorId)
    }

    return Response.json(successResponse(appointments, "Citas obtenidas"), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const appointmentData = await request.json()

    const validation = validateAppointment(appointmentData)
    if (!validation.isValid) {
      return Response.json(errorResponse(validation.errors.join(", "), 400), { status: 400 })
    }

    const storage = getStorage()
    const id = `apt${Date.now()}`
    const appointment = {
      id,
      ...appointmentData,
      status: "scheduled",
    }

    storage.create("appointments", id, appointment)

    return Response.json(successResponse(appointment, "Cita creada"), { status: 201 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}
