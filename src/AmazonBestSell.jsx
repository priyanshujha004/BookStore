import React from "react";

const bestsell=({title,image,price,rating})=>{
    return(
        <div>
        <h1>{title}</h1>
        <img src={image} alt={title}/>
        <h2>{price}</h2>
        <h3>{rating}</h3>    
        </div>
    );
};

const bestbooks=[
    {title:"The Pyschology of Money",image:"https://images-eu.ssl-images-amazon.com/images/I/81Dky+tD+pL._AC_UL900_SR900,600_.jpg",price: 269, rating: 4.5},
    {title:"Atomic Habits",image:"https://images-eu.ssl-images-amazon.com/images/I/81F90H7hnML._AC_UL900_SR900,600_.jpg",price: 491, rating: 4.5},
    {title:"The Power of Your Subconscious Mind",image:"https://images-eu.ssl-images-amazon.com/images/I/61WMgOHyDaL._AC_UL900_SR900,600_.jpg",price: 149, rating: 4.5},
    {title:"Dopamine Detox",image:"https://images-eu.ssl-images-amazon.com/images/I/712K3sdLlRL._AC_UL900_SR900,600_.jpg",price: 199, rating: 4.5},
    {title:"The Art of Being Alone",image:"https://images-eu.ssl-images-amazon.com/images/I/61Ktyy7KymL._AC_UL900_SR900,600_.jpg",price: 193, rating: 4.5},
    {title:"Can we Be Strangers Again?",image:"https://images-eu.ssl-images-amazon.com/images/I/71zpck45b2L._AC_UL900_SR900,600_.jpg",price: 222, rating: 4.5},
    {title:"Gunahon Ke Devta",image:"https://images-eu.ssl-images-amazon.com/images/I/41DdeYNfqLL._AC_UL900_SR900,600_.jpg",price: 235, rating: 4.5},
    {title:"Too Good To Be True",image:"https://images-eu.ssl-images-amazon.com/images/I/81pGO40uexL._AC_UL900_SR900,600_.jpg",price: 273, rating: 4.5},
    {title:"Ikigai",image:"https://images-eu.ssl-images-amazon.com/images/I/81l3rZK4lnL._AC_UL300_SR300,200_.jpg",price: 372, rating: 4.5},
    {title:"The Chief Minister & The Spy",image:"https://images-eu.ssl-images-amazon.com/images/I/71Y09fJXfCL._AC_UL300_SR300,200_.jpg",price: 519, rating: 4.5},

];

const amazon=()=>{
    return (
        <div>
            {
                bestbooks.map((item)=>(<bestsell {...item}/>))
            }
        </div>

    );
};

export default bestbooks;