export default function SearchBar(){
return (
<button className="search-pill" aria-label="Open search">
<span>Anywhere</span>
<span className="divider" />
<span>Any week</span>
<span className="divider" />
<span className="muted">Add guests</span>
<span className="search-icon" aria-hidden>🔍</span>
</button>
)
}