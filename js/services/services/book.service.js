'use strict'
var gBooks
const STORAGE_KEY = 'bookDB'


function getBooks() {

    if (!gBooks) {
        gBooks = loadFromStorage(STORAGE_KEY)
        if (!gBooks || !gBooks.length) {
            gBooks = [
                getBook('The adventures of Lori Ipsi', 120, 'img/lori-ipsi.jpg'),
                getBook('World Atlas', 300, 'img/World Atlas.jpg'),
                getBook('Zorba the Greek', 87, 'img/Zorba the Greek.jpg')
            ]
            _saveBooks()
        }
    }
    return gBooks
}

function getBook(txt, price, imgUrl) {
    return {
        id: 'b' + getRandomInt(0, 401),
        title: txt,
        price,
        imgUrl,
        rating: getRandomInt(1, 6)
    }
}

function removeBook(bookId) {
    const bookIdx = gBooks.findIndex(book => book.id === bookId)
    if (bookIdx !== -1) gBooks.splice(bookIdx, 1)

    _saveBooks()
}

function updatePrice(bookId, newPrice) {
    const bookIdx = gBooks.findIndex(book => book.id === bookId)
    if (bookIdx !== -1) {
        const book = gBooks[bookIdx]
        book.price = newPrice
    }

    _saveBooks()
}

function addBook(txt, price) {
    gBooks.push(getBook(txt, price))

    _saveBooks()
}

function readBook(bookId) {
    const book = gBooks.find(book => book.id === bookId)
    return book
}

function _saveBooks() {
    saveToStorage(STORAGE_KEY, gBooks)
}

function filterBooks(filterBy) {
    const bookFilter = getBooks().filter(book => {
        return book.title.toLowerCase().startsWith(filterBy.title.toLowerCase())
            && book.rating >= filterBy.minRating
    })
    return bookFilter
}

function sortBooks(sortBy, filteredBooks) {
    // var books = gBooks
    var books = filteredBooks

    if (sortBy.title) {
        const sortDir = sortBy.title
        books = books.toSorted((b1, b2) => b1.title.localeCompare(b2.title) * sortDir)
    }
    else if (sortBy.rating) {
        const sortDir = sortBy.rating
        books = books.toSorted((b1, b2) => (b1.rating - b2.rating) * sortDir)
    }
    else if (sortBy.price) {
        const sortDir = sortBy.price
        books = books.toSorted((b1, b2) => (b1.price - b2.price) * sortDir)
    }
    return books
}

function getExpensiveBookCount() {
    const expensive = gBooks.filter(book => book.price > 200)
    return expensive.length
}
function getAverageBookCount() {
    const average = gBooks.filter(book => book.price >= 80 && book.price <= 200)
    return average.length
}

function getCheapBookCount() {
    const cheap = gBooks.filter(book => book.price < 80)
    return cheap.length
}

function getPageCount(options) {
    const page = options.page
    const filterBy = options.filterBy
    const books = filterBooks(filterBy)
    console.log('books: ', books)
    const pageCount = Math.ceil(books.length / page.size)
    return pageCount
}

function getPageBounds(options) {
    const page = options.page
    const start = page.idx * page.size
    const end = start + page.size
    return { start, end }
}
