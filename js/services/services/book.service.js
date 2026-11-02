'use strict'
var gBooks
// getBooks()
function getBooks() {
    if (!gBooks) {
        gBooks = [
            getBook('The adventures of Lori Ipsi', 120, 'lori-ipsi.jpg'),
            getBook('World Atlas', 300, 'World Atlas.jpg'),
            getBook('Zobra the Greek', 87, 'Zobra the Greek.jpg')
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