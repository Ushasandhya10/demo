import { Component } from "react";

class Foodcards extends Component{
    constructor(props){
        super(props)
    }
    render() {
        console.log(this.props);
        return <div id="foodcard">
            <img src={this.props.src} alt={this.props.alt}/>
            <h1 id="heading">{this.props.title}</h1>
            <p id="paragragh">{this.props.description}</p>
            <strong>{this.props.cat}</strong>
            <br></br>
            <strong>${this.props.price}</strong>
            <p>VEG:{this.props.veg ? "🟢veg" : "🔴non-veg" }</p>
            
        </div>
    }
}
export default Foodcards;