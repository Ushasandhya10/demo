const Footer=({heading,items})=>{
    return(
        <div id="footercard">
            <h1></h1>
            <h3 id="head">{heading}</h3>
            
                <ul>{items.map(item=><li>{item}</li>)}</ul>
            
        </div>
    )
}
export default Footer;