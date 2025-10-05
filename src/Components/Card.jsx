import '../index.css'


export default function Card(props){
    return(
        <>
            <div className="card">
                <img src={props.image} alt="first image" className="images"></img>
                <div className="content" >
                    <div className="content-heading">
                        <h3>{props.movieName}</h3>
                        <a href={props.reference}>View IMdb</a>
                    </div>
                    <h1>{props.heroName}</h1>
                    <h4>{props.releaseDate} </h4>
                    <p>{props.description}</p>
                   

                </div>
            </div>
        </>
    )
}