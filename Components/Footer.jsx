export default function Footer(){
return (
<footer className="footer">
<div className="footer-inner">
<div className="footer-item">© {new Date().getFullYear()} NotAirbnb, Inc.</div>
<div className="footer-item">· Privacy · Terms · Sitemap · Company details</div>
</div>
</footer>
)
}