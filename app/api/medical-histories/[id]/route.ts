import { getStorage } from "@/backend/lib/storage"
import { successResponse, errorResponse } from "@/backend/lib/response-handler"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const storage = getStorage()
    const history = storage.getById("medicalHistories", id)

    if (!history) {
      return Response.json(errorResponse("Historial no encontrado", 404), { status: 404 })
    }

    return Response.json(successResponse(history), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const updates = await request.json()

    const storage = getStorage()
    const history = storage.update("medicalHistories", id, updates)

    return Response.json(successResponse(history, "Historial actualizado"), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const storage = getStorage()
    storage.delete("medicalHistories", id)

    return Response.json(successResponse(null, "Historial eliminado"), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}
