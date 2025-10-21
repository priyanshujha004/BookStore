import React from 'react'

const Book = ({title, author, price}) => {
  return (
    <div>
      <h1>{title}</h1>
      {/* <img src={image} alt={title}/> */}
      <h2>{author}</h2>
      <h3>Rs.{price}</h3>
    </div>
  );
};

const books = [
    {title: "Let us C", author: "Yashwant Kantikar", price: 350 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 450 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 550 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 350 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 450 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 550 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 350 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 450 },
    {title: "Let us C", author: "Yashwant Kantikar", price: 550 },
];
    

const BookStore = () => {
    return (
        <div>
            {/* <Book 
            author={books[0].author}
            price={books[0].price}
            title={books[0].title}/>
            <Book 
            author={books[1].author}
            price={books[1].price}
            title={books[1].title}/>
            
            <Book {...books[2]}/>  */}
            {/*... is a spread operator in JavaScript*/}

            {
            books.map((item)=>(<Book {...item}/>))
            }
            {/* Find out top 10 selling books of amazon with title, image, price and star rating. Show all the books using React*/}
        </div>
    );
};
    

export default BookStore;