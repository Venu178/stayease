export const money=n=>'₹'+Number(n||0).toLocaleString('en-IN');
export const dateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const nights=(a,b)=>Math.max(0,Math.round((Date.parse(dateKey(b))-Date.parse(dateKey(a)))/86400000));
export const total=(rate,a,b,rooms)=>rate*nights(a,b)*rooms;
export function available(bookings,hotelId,roomName,from,to,rooms,stock){return bookings.filter(b=>b.status==='Confirmed'&&b.hotelId===hotelId&&b.roomName===roomName&&b.from<dateKey(to)&&b.to>dateKey(from)).reduce((n,b)=>n+b.rooms,0)+rooms<=stock}
