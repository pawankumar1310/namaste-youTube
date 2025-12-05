const Comments = ({ data }) => {
    const { name, message, replies } = data;
    return (
        <>
            <div className="flex shadow-sm p-2 m-2 bg-gray-100 rounded-lg">
                <img alt="user-icon"
                    className="w-8 h-8 cursor-pointer"
                    src="./src/assets/user.png"
                />
                <div className="px-3 text-sm">
                    <p className="font-bold">{name}</p>
                    <p>{message}</p>
                </div>
            </div>

        </>
    )
}

export default Comments;