import Book from './Book'
export default function Library({books}){
    return(
        <div>
            <h1>My national Central Library</h1>
            <p>book collection  {books.length}</p>
            <p>address: </p>
            <ul>
                {
                    books.map(book=> <Book key={book.id} book={book}></Book>)
                }
            </ul>
        </div>
    )
}