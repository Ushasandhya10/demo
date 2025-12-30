import { Component } from "react";
import {hotelCards,foodCards,movieCards} from "./data";
import HotelCards from "./components/cards/HotelCards";
import Foodcards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovieCard";

class Cards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(hotelCards);
        console.log(foodCards);
        console.log(movieCards);
        return (
         <>
         <h1 style={{borderRight:"50px"}}>HotelCards</h1>
        <div style={{display:"flex",flexWrap:"wrap"}}>
        {hotelCards.map(hotelCard=>{
            return <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} description={hotelCard.description} price={hotelCard.pricePerNight} rating={hotelCard.rating} location={hotelCard.location} ameneties={hotelCard.amenities}/>
        })}
        </div>
        <br></br>
        <br></br>
        <h1>FoodCards</h1>
        <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-evenly"}}>
            {foodCards.map(foodCard=>{
                return <Foodcards src={foodCard.imgSrc} alt={foodCard.title} description={foodCard.description} cat={foodCard.category} price={foodCard.price} veg={foodCard.isVeg}/>
            })}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-evenly" }}>
  {movieCards.map(movieCard => (
    <MovieCards
      key={movieCard.id}
      title={movieCard.title}
      src={movieCard.imgSrc}
      alt={movieCard.title}
      description={movieCard.description}
      genre={movieCard.genre}
      releaseYear={movieCard.releaseYear}
      rating={movieCard.rating}
      duration={movieCard.duration}
    />
  ))}
</div>


       
        </>
    );}
}
export default Cards;