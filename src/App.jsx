
import './App.css'
import Header from './Components/Header'
import Card from './Components/Card'
import data from './Datas/data.js'
import Footer from './Components/Footer.jsx'

export default function App() {
const CardElements = data.map((x) => {
  return(
    <Card key={x.movieName}
    image = {x.image}
    movieName = {x.movieName}
    reference = {x.reference}
    heroName = {x.heroName}
    releaseDate = {x.releaseDate}
    description = {x.description}
    />
  )
})

  return (
    <>
    <Header/>

   <main className='card-container' >{CardElements}</main>
    <Footer/>
   
    
    </>
  )
}


