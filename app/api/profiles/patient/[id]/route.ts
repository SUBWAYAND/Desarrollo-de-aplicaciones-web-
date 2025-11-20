import { getStorage } from "@/backend/lib/storage"
import { successResponse, errorResponse } from "@/backend/lib/response-handler"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const storage = getStorage()
    const profile = storage.getById("patientProfiles", id)

    if (!profile) {
      return Response.json(errorResponse("Perfil no encontrado", 404), { status: 404 })
    }

    return Response.json(successResponse(profile), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await Promise.resolve(params)
    const updates = await request.json()

    const storage = getStorage()
    const profile = storage.update("patientProfiles", id, updates)

    return Response.json(successResponse(profile, "Perfil actualizado"), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}
