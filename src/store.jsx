import{createContext,useContext,useEffect,useState}from'react';import{hotels as seed,initialBookings}from'./data.js';
const Context=createContext(null);const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('stay-'+k))??d}catch{return d}};
export function StayProvider({children}){const[hotels,H]=useState(()=>read('hotels',seed)),[bookings,B]=useState(()=>read('bookings',initialBookings)),[favorites,F]=useState(()=>read('favorites',[])),[viewed,V]=useState(()=>read('viewed',[])),[users,U]=useState(()=>read('users',[])),[user,A]=useState(()=>read('user',null)),[dark,D]=useState(()=>read('dark',false)),[toast,T]=useState('');
useEffect(()=>{for(const [k,v] of Object.entries({hotels,bookings,favorites,viewed,users,user,dark}))localStorage.setItem('stay-'+k,JSON.stringify(v));document.documentElement.dataset.theme=dark?'dark':'light'},[hotels,bookings,favorites,viewed,users,user,dark]);
useEffect(()=>{if(!toast)return;const t=setTimeout(()=>T(''),3000);return()=>clearTimeout(t)},[toast]);
const favorite=id=>{F(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);T(favorites.includes(id)?'Removed from favourites':'Saved to favourites')};
const view=id=>V(v=>[id,...v.filter(x=>x!==id)].slice(0,8));const book=b=>{const record={...b,id:'SE-'+Date.now().toString().slice(-8),status:'Confirmed'};B(old=>[record,...old]);T('Booking confirmed');return record};
const cancel=id=>{B(old=>old.map(b=>b.id===id?{...b,status:'Cancelled'}:b));T('Booking cancelled')};
const signIn=(email,password)=>{const found=users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password);if(!found)return false;A(found);return true};
const register=u=>{if(users.some(x=>x.email.toLowerCase()===u.email.toLowerCase()))return false;U(old=>[...old,u]);A(u);return true};
return <Context.Provider value={{hotels,H,bookings,B,favorites,favorite,viewed,view,book,cancel,users,U,user,A,dark,D,signIn,register,notify:T}}>{children}{toast&&<div className="toast-stay" role="status">{toast}</div>}</Context.Provider>}
export const useStay=()=>useContext(Context);
