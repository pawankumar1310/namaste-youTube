import { useEffect } from "react";
import ChatMessage from "./ChatMessage";

const LiveChat = () => {

    useEffect(() => {
        const timer = setInterval(() => {
            //API Polling
            console.log("API Polling");
        }, 1000);

        return () => clearInterval(timer);
    }, [])

    return (
        <>
            <div className="ml-1 p-2 border border-black w-full h-[420px] bg-gray-100 rounded-lg">
                <ChatMessage name="Pawan Kumar" message="This is namaste-react👍" />
                <ChatMessage name="Pawan Kumar" message="This is namaste-react👍" />
                <ChatMessage name="Pawan Kumar" message="This is namaste-react👍" />
            </div>
        </>
    )
}

export default LiveChat;