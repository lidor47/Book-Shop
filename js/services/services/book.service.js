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

function setFilter(txt) {
    const bookFilter = gBooks.filter(book => {
        return book.title.toLowerCase().startsWith(txt.toLowerCase())
    })
    return bookFilter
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