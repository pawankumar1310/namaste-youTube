const VideoCard = ({info})=>{
    console.log(info);
    const {snippet, statistics} = info;
    const {channelTitle, thumbnails, title} = snippet;

    return(
        <>
        <div className="p-2 m-2 shadow-lg w-56 cursor-pointer">
            <img alt="thumbnail"
            src={thumbnails.medium.url}
            />
            <ul>
                <li className="font-bold text-sm">{title}</li>
                <li>{channelTitle}</li>
                <li>{statistics.viewCount} views</li>
            </ul>
        </div>
        </>
    )
}

export default VideoCard;