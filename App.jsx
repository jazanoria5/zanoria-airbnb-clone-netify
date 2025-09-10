import { Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Listing from './pages/Listing.jsx'


function Layout() {
return (
<div className="app">
<Navbar />
<main className="container">
<Outlet />
</main>
<Footer />
</div>
)
}


export default function App() {
return (
<Routes>
<Route element={<Layout />}>
<Route index element={<Home />} />
<Route path="listing/:id" element={<Listing />} />
</Route>
</Routes>
)
}