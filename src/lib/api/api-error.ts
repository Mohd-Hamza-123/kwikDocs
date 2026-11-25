export class ApiError extends Error {
    status: number
    errors: unknown
    data: unknown

    constructor(
        message: string,
        status: number,
        errors?: unknown,
        data?: unknown
    ) {
        super(message)

        this.name = "ApiError"
        this.status = status
        this.errors = errors
        this.data = data

        Object.setPrototypeOf(this, ApiError.prototype)
    }
}