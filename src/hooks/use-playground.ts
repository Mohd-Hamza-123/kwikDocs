import { toast } from "./use-toast"
import { PlaygroundInput } from "@/types/models.type"

const usePlayground = () => {

    const createProject = async (data: PlaygroundInput) => {

      
      
        try {
            const response = await fetch("/api/playground/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })

            const responseData = await response.json()
            console.log(responseData)

            if (responseData.success) {
                toast({
                    title: responseData.message,
                    variant: "default"
                })
                return responseData
            } else {
                toast({
                    title: responseData.message,
                    variant: "destructive"
                })
            }

        } catch (error) {
            console.error(error)
            toast({
                title: "Document Not Saved",
                variant: "destructive"
            })
        }
    }

    return { createProject }
}

export default usePlayground