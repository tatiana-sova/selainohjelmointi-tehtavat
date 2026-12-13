const book = {
    isbn: "",
    name: "",
    authors: [],
    publicationDate: "", 
    getAuthors() { return this.authors; },
    setAuthors(newAuthor) { this.authors = newAuthor; }, 
    getIsbn() { return this.isbn; }, 
    setIsbn(newIsbn) { this.isbn = newIsbn; },
}

const book_1 = {
    ...book, 
    isbn: "978-1593279509",
    name: "Eloquent JavaScript, 3rd Edition",
    authors: ["Marijn Haverbeke"],
    publicationDate: "2018-12-04"
}

const book_2 = {
    ...book, 
    isbn: "978-0596517748",
    name: "JavaScript: The Good Parts",
    authors: ["Douglas Crockford"],
    publicationDate: "2008-05-01"
}

const book_3 = {
    ...book, 
    isbn: "978-0596517748",
    name: "JavaScript: The Good Parts",
    authors: ["Douglas Crockford"],
    publicationDate: "2008-05-01"
}

const sameBook_1_2 = book_1 === book_2
                ? `book_1 and book_2 are the same`
                : `book_1 and book_2 are not the same`
console.log(sameBook_1_2);

const sameBook_Isbn_1_2 = book_1.getIsbn() === book_2.getIsbn()
                ? `Criterion isbn: book_1 and book_2 are the same`
                : `Criterion isbn: book_1 and book_2 are not the same`
console.log(sameBook_Isbn_1_2);

const sameBook_2_3 = book_2 === book_3
                ? `book_2 and book_3 are the same`
                : `book_2 and book_3 are not the same`
console.log(sameBook_2_3);

const sameBook_Isbn_2_3 = book_2.getIsbn() === book_3.getIsbn()
                ? `Criterion isbn: book_2 and book_3 are the same`
                : `Criterion isbn: book_2 and book_3 are not the same`
console.log(sameBook_Isbn_2_3);

