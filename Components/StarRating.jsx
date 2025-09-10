export default function StarRating({ value = 0 }){
const total = 5
const filled = Math.round(Math.min(Math.max(value, 0), total))
return (
<span aria-label={`Rating ${value} of 5`}>
{'★'.repeat(5)}
</span>
)
}