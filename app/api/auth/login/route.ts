import { authenticateUser } from "@/backend/lib/auth"
import { successResponse, errorResponse } from "@/backend/lib/response-handler"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return Response.json(errorResponse("Email y contraseña son requeridos", 400), { status: 400 })
    }

    const user = await authenticateUser(email, password)

    return Response.json(successResponse(user, "Login exitoso"), { status: 200 })
  } catch (error: any) {
    return Response.json(errorResponse(error.message, 401), { status: 401 })
  }
}
