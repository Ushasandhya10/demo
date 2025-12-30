import { Component } from "react";
//import Child from "./Child";
//import Cards from "./Cards"
//import cardDetails from ".data";
//import Foodcards from ".data";
import Cards from "./Cards";
import DefaultProps from "./DefaultProps";
class App extends Component{
    render(){
        return (
        <>
       {/*<Cards/>*/}
       <DefaultProps mobileNo={987654321} username="usha_sand"/>
        </>

   )}
}
export default App