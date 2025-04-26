import { Skeleton } from "../ui/skeleton"
import { RiLoader3Fill } from "react-icons/ri";


const FillLoading = () => {
  return (
    <Skeleton className="absolute inset-0 flex justify-center items-center w-full h-full opacity-20 z-50">
        <RiLoader3Fill className="animate-spin" />

    </Skeleton>
  )
}

export default FillLoading