import conf from "@/conf/conf"
import { ApiError } from "./api-error"
type RouteParams = Record<string, string | number>
type QueryParams = Record<string, string | number | boolean>
type apiRequestOptions = {
    url: string,
    data?: unknown,
    query?: QueryParams,
    route?: RouteParams
}

async function responseHandler(response: Response) {
    const data = await response.json()

    // console.log("response.ok = ", response.ok)

    if (!response.ok) {
        // console.log(data)
        throw new ApiError(data.message, response.status, data?.errors, data)
    }
    return data
}

function queryParameterHandler(url: string, query?: QueryParams,) {

    if (!query || Object.entries(query).length === 0) {
        return url
    }

    const searchParams = new URLSearchParams();
    Object.entries(query).map(([key, value]) => {

        searchParams.append(key, String(value))
    })

    // console.log(`${url}?${searchParams.toString()}`)
    return `${url}?${searchParams.toString()}`
}
function routeParameterHandler(url: string, routeParams?: RouteParams) {
    // console.log(routeParams)

    if (!routeParams || Object.entries(routeParams).length === 0) {
        return url
    }

    let finalUrl = url;
    // console.log(Object.entries(routeParams))
    Object.entries(routeParams).forEach(([key, value]) => {
        finalUrl = finalUrl.replace(key, String(value))
    })

    return finalUrl
}

export const routes = {
    me: "/api/auth/me",
    searchDocs: "/api/tech",
    login: "/api/auth/login",
    register: "/api/auth/signup",
    verifyEmail: "/api/auth/verify-email",
    resetPassword: "/api/auth/reset-password",
    createTechnology: "/api/tech/create-tech",
    forgotPassword: "/api/auth/forgot-password",
    logout: "/api/auth/logout"
}

const baseUrl = process.env.NODE_ENV === "production" ? conf.EXPRESS_BASE_URL : "http://localhost:8000"


export const expressRoutes = {
    getDocs: `${baseUrl}/api/docs/tech`,
    getSingleDoc: `${baseUrl}/api/docs/slug`,
    searchDocs: `${baseUrl}/api/docs`
}

export const api = {

    post: async ({ data, url, query, route }: apiRequestOptions) => {
        try {

            const routeUrl = routeParameterHandler(url, route)
            const finalUrl = queryParameterHandler(routeUrl, query)
            // console.log(finalUrl)
            const response = await fetch(finalUrl, {
                method: "POST",
                ...(data instanceof FormData
                    ? {}
                    : {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }),
                body: data instanceof FormData ? data : JSON.stringify(data),
            });

            const responseData = await responseHandler(response)
            return responseData
        } catch (error) {
            throw error
        }
    },
    get: async ({ query, url, route }: apiRequestOptions) => {
        try {

            const routeUrl = routeParameterHandler(url, route)
            const finalUrl = queryParameterHandler(routeUrl, query)
            // console.log(finalUrl)
            const response = await fetch(finalUrl)
            return await responseHandler(response)

        } catch (error) {
            throw error
        }
    }
}