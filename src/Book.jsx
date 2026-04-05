export default function Book({book}){
    console.log('book',book);
    return <li>Name: {book.name} price: {book.price} </li>
}