/*const App=(props)=>{
  console.log(props);
  return (
    <>
    <h1>Welcome to function props</h1>
    <p>
      Name is <strong>{props.ename}</strong> &nbsp;
      Salary is <strong>{props.esalary}</strong>
    </p>
    </>
  )
}
export default App;*/
//destructuring
//const App=({ename,esalary=90,edesg="SE"})=>{
  //console.log(props);
  //return (
   // <>
    //<h1>Welcome to function props</h1>
    //<p>
     // Name is <strong>{ename}</strong> &nbsp;
      {/*default props*/}
      //Salary is <strong>{esalary}</strong>&nbsp;
      //employee desg is <strong>{edesg}</strong>
    //</p>
    //</>
  //)
//}
//export default App;
import {footerData} from "./data";
import DummyCards from "./components/CardsUsingFunProps/DummyCards";

import Footer from "./components/Footer";
const App=()=>{
  return <>
  {/*<div>{movieCards.map(movieCard=>{
    return <DummyCards src={movieCard.imgSrc} title={movieCard.title}/>
  })}
    </div>*/}
    <h1>{footerData.title}</h1>
    <div style={{display:"flex",flexWrap:"wrap"}}>{footerData.sections.map(section=>{
      return <Footer heading={section.heading} items={section.links}/>
    })}</div>
    </>
    
}
export default App;