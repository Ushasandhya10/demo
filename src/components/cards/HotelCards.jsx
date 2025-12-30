import { Component } from "react";
class HotelCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
     
       console.log(this.props.ameneties);
        return ( <>
        
   
        <div id="hotelcard">
            
            <h1 id="heading">{this.props.title}</h1>
            <img src={this.props.src} alt={this.props.title} style={{width:"120px"}}/>
            <p>{this.props.description}</p>
            <span>📍{this.props.location}</span>
            <strong>${this.props.price}</strong>
            <p>Rating <span>{this.props.rating}</span></p>
            <strong>amenities</strong>
            <ol>
                {this.props.ameneties.map(x=><li>{x}</li>)}
            </ol>
         </div>
   </> )}

}
export default HotelCards