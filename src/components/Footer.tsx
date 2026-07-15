import { Cog } from "lucide-react"

export default function Footer() {
    return(
        <div className="flex items-center w-full h-7 bg-stone-700">
            <button>
                <Cog className="text-stone-500 hover:text-stone-300 hover:rotate-90 transition-all duration-150" />
            </button>
        </div>
    )
}