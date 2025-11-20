import { getStorage } from "@/backend/lib/storage"
import { validateMedicalHistory } from "@/backend/lib/validators"
import { successResponse, errorResponse } from "@/backend/lib/response-handler"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get("patientId")

    const storage = getStorage()
    let histories = storage.getAll("medicalHistories")

    if (patientId) {
      histories = histories.filter((h) => h.patientId === patientId)
    }

    return Response.json(successResponse(histories), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const historyData = await request.json()

    const validation = validateMedicalHistory(historyData)
    if (!validation.isValid) {
      return Response.json(errorResponse(validation.errors.join(", "), 400), { status: 400 })
    }

    const storage = getStorage()
    const id = `mh${Date.now()}`
    const history = {
      id,
      ...historyData,
      date: new Date().toISOString().split("T")[0],
    }

    storage.create("medicalHistories", id, history)

    return Response.json(successResponse(history, "Historial creado"), { status: 201 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 500), { status: 500 })
  }
}
