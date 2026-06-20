function Course({ books, search }) {
  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Courses</h2>

      {filteredBooks.length === 0 ? (
        <p>No results found</p>
      ) : (
        <div className="grid">
          {filteredBooks.map((book) => (
            <div key={book.id} className="card">
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Course;