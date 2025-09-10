import { useState, useMemo } from 'react'
import { listings as seed } from '../data/listings.js'
import CategoryPills from '../Components/CategoryPills.jsx'
import Card from '../Components/Card.jsx'


const CATEGORIES = [
{ label: 'All', icon: '✨' },
{ label: 'Beachfront', icon: '🏖️' },
{ label: 'Cabins', icon: '🪵' },
{ label: 'A-frames', icon: '⛰️' },
{ label: 'Tiny homes', icon: '🏡' },
{ label: 'Trending', icon: '🔥' },
]


export default function Home(){
const [active, setActive] = useState('All')


const listings = useMemo(() => {
if (active === 'All') return seed
return seed.filter(l => l.category === active)
}, [active])


return (
<div>
<CategoryPills categories={CATEGORIES} active={active} onSelect={setActive} />


<div className="grid" role="list">
{listings.map(l => <Card key={l.id} listing={l} />)}
</div>
</div>
)
}