import { Component } from "react";

class MovieCards extends Component{
    constructor(props){
        super(props)
    }
    render() {
    return (
        <div id="moviecards">
            <img src={this.props.src} alt={this.props.alt} />
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
            <p>
              <strong>Release Year:</strong> {this.props.releaseYear}
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {this.props.rating}
            </p>
        </div>
    );
}

}

export default MovieCards;