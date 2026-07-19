import { useEffect, useRef, useState } from "react"
import { open } from '@tauri-apps/plugin-dialog';
import { invoke } from "@tauri-apps/api/core";

export default function Topbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => setIsOpen(!isOpen);
    const btnRef = useRef(null);
   
    const fileOptions = [
        {label: "Open Folder", action: "open_folder"},
        {label: "Create Folder", action: "create_folder"},
        {label: "Create File", action: "create_file"}
    ];

    const handleAction = async (action: string) => {
        console.log("clicked", action);
        switch(action) {
            case "open_folder":
               const folder = await open({ directory: true });
                console.log(folder);
                break;
        }
        setIsOpen(false);
    }
    
    useEffect(() => {
        const close = (e: MouseEvent) => {
            if (!btnRef.current) return;
            if (!btnRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }
        document.body.addEventListener('click', close);
        return () => document.body.removeEventListener('click', close)
    }, [setIsOpen])

    return(
        <div className="flex items-start top-0 w-screen h-5 bg-stone-700">
            <div className="relative" ref={btnRef}>
                <button className="text-md text-white" onClick={toggle}>File</button>

                {isOpen && (
                    <ul className="bg-stone-500 text-white absolute min-w-[180px]">
                        {fileOptions.map((fileO, index) =>
                            <li 
                                key={index} 
                                onClick={() => handleAction(fileO.action)}
                                className="text-sm"
                                >
                                {fileO.label}
                            </li>
                    )}
                    </ul>
                )}
            </div>
        </div>
    )
}