import { useParams } from 'react-router-dom'
import { getListingById } from '../data/listings.js'
import StarRating from '../Components/StarRating.jsx'


export default function Listing(){
const { id } = useParams()
const listing = getListingById(id)


if (!listing) return <p>Listing not found.</p>


return (
<div className="listing">
<div>
<div className="listing-header">
<div>
<h1 style={{margin:'0 0 .25rem 0'}}>{listing.title}</h1>
<div className="muted">
<span className="rating"><StarRating value={listing.rating} /> {listing.rating.toFixed(2)}</span>
{' · '}{listing.location}
{listing.isSuperhost && <> · <span className="badge">Superhost</span></>}
</div>
</div>
</div>


<div className="gallery" style={{margin:'1rem 0'}}>
<img src={listing.imageUrl} alt={listing.title} />
</div>


<section>
<h2 style={{margin:'0 0 .5rem 0'}}>About this place</h2>
<p className="muted">Spacious and stylish stay with great access to local attractions. Fast Wi‑Fi, self check‑in, and dedicated workspace. This is a demo description to mirror Airbnb’s layout.</p>
</section>
</div>


<aside className="reserve-card">
<div className="price-large">₱{listing.price.toLocaleString()} <span className="muted" style={{fontWeight:400}}>/ night</span></div>
<div className="muted" style={{margin:'0 0 .75rem 0'}}>4 nights · {listing.rating.toFixed(2)} rating</div>
<button className="btn">Reserve</button>
<p className="muted" style={{fontSize:'.85rem',marginTop:'.75rem'}}>You won’t be charged yet</p>
</aside>
</div>
)
}