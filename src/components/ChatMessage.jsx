const ChatMessage = ({name, message}) => {
    return (
        <>
            <div className="flex items-center text-sm shadow-lg p-1">
                <img alt="user-icon"
                    className="h-8 cursor-pointer"
                    src="./src/assets/user.png"
                />
                <span className="font-bold px-2">{name}</span>
                <span>{message}</span>
            </div>
        </>
    )
}

export default ChatMessage;