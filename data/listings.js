export const listings = [
{
id: '1',
title: 'Cozy Beachfront Cabin',
location: 'San Juan, La Union, Philippines',
rating: 4.86,
price: 3250,
imageUrl: 'https://images.unsplash.com/photo-1714894325301-76ecfeddea09?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
isSuperhost: true,
category: 'Beachfront'
},
{
id: '2',
title: 'Minimalist City Loft',
location: 'Makati, Metro Manila, Philippines',
rating: 4.73,
price: 4200,
imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
isSuperhost: false,
category: 'Trending'
},
{
id: '3',
title: 'Mountain View A-Frame',
location: 'Sagada, Mountain Province, Philippines',
rating: 4.92,
price: 3800,
imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop',
isSuperhost: true,
category: 'A-frames'
},
{
id: '4',
title: 'Lakeside Tiny Home',
location: 'San Pablo, Laguna, Philippines',
rating: 4.81,
price: 2900,
imageUrl: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=1200&auto=format&fit=crop',
isSuperhost: false,
category: 'Tiny homes'
}
]


export const getListingById = (id) => listings.find(l => l.id === id)