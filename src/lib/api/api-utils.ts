import { ApiError } from "./api-error";

export function handleApiError(error: unknown) {

    if (error instanceof ApiError) {

        const validationErrors = error.errors as {
            formErrors?: string[]
            fieldErrors?: Record<string, string[] | undefined>
        } | undefined

        // Get the first field validation error
        const firstFieldError = Object.values(
            validationErrors?.fieldErrors ?? {}
        )
            .flat()
            .find(Boolean)

        const firstFormError = validationErrors?.formErrors?.[0]

        return {
            title: error.message || "Request failed",
            message:
                firstFieldError ||
                firstFormError ||
                error.message ||
                "Something went wrong.",
        }
    }

    if (error instanceof Error) {
        return {
            message: error.message,
        }
    }

    return {
        title: "Request failed",
        description: "An unexpected error occurred.",
    }
}