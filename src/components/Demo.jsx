import { useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import { findNthPrime } from "../utils/helper";

const Demo = () => {
    const [text, setText] = useState(0);
    const [darkTheme, setDarkTheme] = useState(false);

    // heavy operation
    const primeNumber = useMemo(()=> findNthPrime(text), [text]);
    return (
        <>
            <div className="flex">
                <Sidebar />
                <div className={"p-2 m-4 border border-black rounded-4xl w-96 h-96 " + (darkTheme && "bg-gray-500 text-white")}>
                    <div
                        className="p-1 m-2 bg-green-500 rounded-lg text-center cursor-pointer"
                        onClick={() => setDarkTheme(!darkTheme)}
                    >Toggle Theme</div>
                    <input
                        className={"px-2 py-1 m-2 border border-black w-86 rounded-lg " + (darkTheme && "bg-white text-black")}
                        type="number"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />

                    <div className="font-bold m-2 p-1">
                        Nth prime : {primeNumber}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Demo;