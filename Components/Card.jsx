import { Link } from 'react-router-dom'
import StarRating from './StarRating.jsx'


export default function Card({ listing }){
const { id, title, location, rating, price, imageUrl, isSuperhost } = listing
return (
<Link to={`/listing/${id}`} className="card" aria-label={`${title} in ${location}`}>
<img className="card-img" src={imageUrl} alt={title} loading="lazy" />
<div className="card-top">
<div className="card-title">{title}</div>
<div className="rating"><StarRating value={rating} /><span>{rating.toFixed(2)}</span></div>
</div>
<div className="card-location">{location}</div>
<div className="card-price">
{isSuperhost && <span className="badge">Superhost</span>}
<strong>₱{price.toLocaleString()}</strong> night
</div>
</Link>
)
}