
import worldLogo from '../assets/world-icon.png'
import '../index.css'

export default function Header(){
    return(
        <>
        <nav className='header-section'>
            <img src={worldLogo} alt="wordld-image" className="world-image"></img>
            <span className='header-title'>My Movie Journal</span>
        </nav>
        </>
    )
}