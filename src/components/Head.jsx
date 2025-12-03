const Head = () => {
    return (
        <>
            <div className="grid grid-flow-col p-3  shadow-lg">
                <div className="flex col-span-1">
                    <img alt="hamburger"
                        className="h-6"
                        src="./src/assets/hamburger.png"
                    />
                    <img 
                        className="h-10 mx-6 -mt-2"
                    alt="youtube-logo"
                         src="./src/assets/youtube.png"
                    />
                </div>
                <div className="flex col-span-10 justify-center h-8">
                    <input type="text" className="border w-1/2 rounded-l-full" />
                    <img alt="search-icon"
                    className="border rounded-r-full px-4 py-1 bg-gray-200"
                    src="./src/assets/search.png"
                    />
                </div>
                <div className="col-span-1">
                    <img alt="user-icon"
                    className="h-8"
                        src="./src/assets/user.png"
                    />
                </div>
            </div>
        </>
    )
}

export default Head;