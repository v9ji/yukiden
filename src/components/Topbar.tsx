import { useEffect, useRef, useState } from "react"

export default function Topbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => setIsOpen(!isOpen);
    const fileOptions = ["Create Folder", "Create File", "Open Folder", "Open File"]
    const btnRef = useRef(null);

    useEffect(() => {
        const close = (e: MouseEvent) => {
            if (!btnRef.current) return;
            if (!btnRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }
        document.body.addEventListener('mousedown', close);
        return () => document.body.removeEventListener('mousedown', close)
    }, [setIsOpen])

    return(
        <div className="flex items-start top-0 w-screen h-5 bg-stone-700">
            <div className="relative" ref={btnRef}>
                <button className="text-md text-white" onClick={toggle}>File</button>

                {isOpen && (
                    <ul className="bg-stone-500 text-white absolute min-w-[180px]">
                        {fileOptions.map((fileO, index) =>
                            <li key={index} className="text-sm">{fileO}</li>
                    )}
                    </ul>
                )}
            </div>
        </div>
    )
}