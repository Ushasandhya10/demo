const DummyCards=({src,title})=>{
    return(
        <div>
            <img src={src} alt={title} style={{width:"150px"}}/>
        </div>
    )
}
export default DummyCards;