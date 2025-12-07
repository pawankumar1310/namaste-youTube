import { useRef, useState } from "react";

const Demo2 = () => {
    let x = 0;
    const[y, setY] = useState(0);
    const ref = useRef(0);
    /** 
     *  not ref like ref = 0
     * ref = {current : 0}
     * It behaves value inside a object
     **/

    return (
        <>
            <div className="p-2 m-4 border border-black w-96 h-96 rounded-4xl">
                <div>
                    <button 
                    onClick={()=>{
                        x = x + 1;
                    }}
                    className="p-2 m-2 bg-green-200 rounded-lg cursor-pointer">Increase x</button>
                    <span>Let x = {x}</span>
                </div>
                <div>
                    <button 
                    onClick={()=>{
                        setY(y + 1);
                    }}
                    
                    className="p-2 m-2 bg-green-200 rounded-lg cursor-pointer">Increase y</button>
                    <span>State y = {y}</span>
                </div>
                 <div>
                    <button 
                    onClick={()=>{
                        ref.current = ref.current + 1;
                    }}
                    
                    className="p-2 m-2 bg-green-200 rounded-lg cursor-pointer">Increase ref</button>
                    <span>Ref = {ref.current}</span>
                </div>
            </div>
        </>
    )
}

export default Demo2;