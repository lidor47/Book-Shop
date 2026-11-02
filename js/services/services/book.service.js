'use strict'
var gBooks
// getBooks()
function getBooks() {
    if (!gBooks) {
        gBooks = [
            getBook('The adventures of Lori Ipsi', 120, 'img/lori-ipsi.jpg'),
            getBook('World Atlas', 300, 'img/World Atlas.jpg'),
            getBook('Zorba the Greek', 87, 'img/Zorba the Greek.jpg')
        ]
    }
    return gBooks
}

function getBook(txt, price, imgUrl) {
    return {
        id: 'b' + getRandomInt(0, 401),
        title: txt,
        price,
        imgUrl
    }
}

function removeBook(bookId) {
    const bookIdx = gBooks.findIndex(book => book.id === bookId)
    if (bookIdx !== -1) gBooks.splice(bookIdx, 1)
}

function updatePrice(bookId, newPrice) {
    const bookIdx = gBooks.findIndex(book => book.id === bookId)
    if (bookIdx !== -1) {
        const book = gBooks[bookIdx]
        book.price = newPrice
    }
}

function addBook(txt, price) {
    gBooks.push(getBook(txt, price))
}

function readBook(bookId) {
    const book = gBooks.find(book => book.id === bookId)
    return book
}