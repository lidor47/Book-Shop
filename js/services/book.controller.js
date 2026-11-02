'use strict'

function onInit() {
    render()
}

function render() {
    // console.log('Hey and Hello World')
    const books = getBooks()
    var strHTML = books.map(book => {
        return `<tr>
                <td>${book.title}</td>
                <td>${book.price}</td>
                <td>
                    <button class="read-btn" onclick="onRead()">Read</button>
                    <button class="update-btn" data-id="${book.id}" onclick="onUpdateBook(this)">Update</button>
                    <button class="delete-btn" data-id="${book.id}" onclick="onRemoveBook(this)">Delete</button>
                </td>
            </tr>`
    })
    document.querySelector('.books-list').innerHTML = strHTML.join('')
}

function onRemoveBook(elBtn) {
    console.log('remove')
    console.log('elbtn', elBtn.dataset.id)
    removeBook(elBtn.dataset.id)

    render()
}

function onUpdateBook(elBtn) {
    console.log('update')
    console.log('elbtn', elBtn.dataset.id)
    const newPrice = prompt('Enter Your Price:')
    if (newPrice !== null && !isNaN(newPrice) && newPrice.trim() !== '') {
        updatePrice(elBtn.dataset.id, +newPrice)
        render()
    }
}

function onAddBook() {
    const bookTitle = prompt('Enter The Name Of Your Book')
    if (bookTitle !== null && bookTitle.trim() !== '') {
        const price = prompt('Enter Your Price:')
        if (price !== null && !isNaN(price) && price.trim() !== '') {
            addBook(bookTitle, +price)
            render()
        }
    }
}
