import { Component } from "react";

class App extends Component{
  constructor(){
    super();
    this.state={name:"radhika"}


  }
  try=()=>{
    //this.setState({name:"monica"})
    this.setState({name:this.state.name.toUpperCase()})
  }
  render(){
    console.log(this.state.name);
    return(
      <>
      <h1>Welcome {this.state.name}</h1>
      <button onClick={this.try}>changeName</button>
      <button onClick={this.try}>changeCase</button>
      </>
    )
  }

}
export default App;
