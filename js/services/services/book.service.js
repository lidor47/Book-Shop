'use strict'
var gBooks
// getBooks()
function getBooks() {
    gBooks = [
        getBook('The adventures of Lori Ipsi', 120, 'lori-ipsi.jpg'),
        getBook('World Atlas', 300, 'World Atlas.jpg'),
        getBook('Zobra the Greek', 87, 'Zobra the Greek.jpg')
    ]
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