import { getStorage } from "@/backend/lib/storage"
import { successResponse, errorResponse } from "@/backend/lib/response-handler"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const storage = getStorage()
    const appointment = storage.getById("appointments", id)

    if (!appointment) {
      return Response.json(errorResponse("Cita no encontrada", 404), { status: 404 })
    }

    return Response.json(successResponse(appointment), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const updates = await request.json()

    const storage = getStorage()
    const appointment = storage.update("appointments", id, updates)

    return Response.json(successResponse(appointment, "Cita actualizada"), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const storage = getStorage()
    storage.delete("appointments", id)

    return Response.json(successResponse(null, "Cita eliminada"), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}
