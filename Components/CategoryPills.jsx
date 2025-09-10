export default function CategoryPills({ categories, active, onSelect }){
return (
<div className="categories" role="tablist" aria-label="Categories">
{categories.map(cat => (
<button
key={cat.label}
className={`pill ${active === cat.label ? 'active' : ''}`}
role="tab"
aria-selected={active === cat.label}
onClick={() => onSelect(cat.label)}
title={cat.label}
>
<span style={{marginRight:'.35rem'}}>{cat.icon}</span>
{cat.label}
</button>
))}
</div>
)
}