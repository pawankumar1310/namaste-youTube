import { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import generateRandomName, { generateRandomMessage } from "../utils/helper";

const LiveChat = () => {
    const chatMessages = useSelector(store => store.chat.messages);
    const [liveMessage, setLiveMessage] = useState("");

    const dispatch = useDispatch();
    useEffect(() => {
        const timer = setInterval(() => {
            //API Polling
            dispatch(addMessage({
                name: generateRandomName(),
                message: generateRandomMessage(20)
            }))
        }, 1500);

        return () => clearInterval(timer);
    }, [])

    return (
        <>
        <p className="absolute font-bold shadow px-5 ml-1 py-2 bg-blue-200 w-80 border border-black rounded-lg">Live Chat</p>
            <div className="ml-1 p-2 border border-black w-full h-[420px] bg-gray-100 rounded-lg overflow-y-scroll flex flex-col-reverse">
                
                {chatMessages.map((chat, index) =>
                    <ChatMessage
                        key={index}
                        name={chat.name} message={chat.message} />)}
            </div>
            <form
            onSubmit={
                (e)=> {
                    e.preventDefault();
                    dispatch(addMessage({
                        name:"Pawan Kumar",
                        message:liveMessage
                    }));
                    setLiveMessage("");
                }
            }
             className="w-full border border-black rounded-lg m-1" >
                <input
                    placeholder="Type Message"
                    value={liveMessage}
                    onChange={(e) => setLiveMessage(e.target.value)}
                    className="border border-black m-2 rounded-lg px-3"
                    type="text" />
                <button className="px-6 ml-2 cursor-pointer bg-blue-300 rounded-lg font-bold">Send</button>
            </form>
        </>
    )
}

export default LiveChat;