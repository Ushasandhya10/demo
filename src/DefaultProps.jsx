import { Component } from "react";

export default class DefaultProps extends Component{
    constructor(props){
        super(props);
    }
    static defaultprops={
        email:"ushasandhya10@gmail.com",
        gender:"F"
    }
    render(){
        console.log(this.props);
        return <div>{this.props.gender}</div>;
    }
}