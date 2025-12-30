import { Component } from "react";

class CounterApplication extends Component{
    constructor(){
    super();
    this.state={val:0}
}
try=()=>{
    this.setState({val:this.state.val+1})
}
reset=()=>{
    this.setState({val:this.state.val=0})
   
}
diff=()=>{
    this.setState({val:this.state.val-1})
}
render(){
    console.log(this.state.val);
    return(
      <div>
      <h1>welcome to counter Application</h1>
      <button onClick={this.try}>+</button>
      <strong>{this.state.val}</strong>
      <button onClick={this.diff} disabled={this.state.val===0}>-</button>
      <button onClick={this.reset}>Reset</button>
      </div>
    )
  }

}
export default CounterApplication;
