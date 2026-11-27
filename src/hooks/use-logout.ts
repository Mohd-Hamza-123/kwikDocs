'use client'
import { toast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
import { useCallback, useState } from 'react'
import { api, routes } from '@/lib/api/common'
import { handleApiError } from '@/lib/api/api-utils'
import { useQueryClient } from '@tanstack/react-query'

interface UseLogoutOptions {
    onSuccess?: () => void
}

const useLogout = ({ onSuccess }: UseLogoutOptions = {}) => {

    const router = useRouter()
    const queryClient = useQueryClient()

    const [isLoggingOut, setIsLoggingOut] = useState(false)


    const logout = useCallback(async () => {
        if (isLoggingOut) return

        setIsLoggingOut(true)

        try {
            await api.post({
                url: routes.logout,
            })

            // Clear all cached user and application data
            queryClient.clear()

            // Execute optional callback
            onSuccess?.()

            // Refresh server-rendered components
            router.refresh()

        } catch (error) {

            const { title, message } = handleApiError(error)

            toast({
                title,
                variant: 'destructive',
                description: message,
            })

        } finally {
            setIsLoggingOut(false)
        }

    }, [isLoggingOut, queryClient, router, toast, onSuccess])

    return {
        logout,
        isLoggingOut,
    }
}

export default useLogout
