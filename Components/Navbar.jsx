import { Link } from 'react-router-dom'
import SearchBar from './SearchBar.jsx'


export default function Navbar(){
return (
<header className="navbar">
<div className="nav-inner">
<Link to="/" className="logo" aria-label="Airbnb Home">
<span className="logo-dot" />
airbnb
</Link>


<SearchBar />


<div className="user-actions">
<button className="muted" style={{background:'transparent',border:'none',cursor:'pointer'}}>Airbnb your home</button>
<button title="Language" aria-label="Language" style={{background:'transparent',border:'none',cursor:'pointer'}}>🌐</button>
<div className="menu-avatar">
<span>☰</span>
<span role="img" aria-label="avatar">👤</span>
</div>
</div>
</div>
</header>
)
}