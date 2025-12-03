import Button from "./Button";

const ButtonList = ()=>{

    const buttonName = ["ALL", "Cricket", "Sports", "Hockey", "Education", "Exercise", "Gym", "Reading", "Book", "Travelling", "News"]
    return (
        <>
        <div className="flex">
            {buttonName.map((buttonName, index)=> <Button key={index} name={buttonName}/>)}
        </div>
        </>
    )
}

export default ButtonList;