'use strict'
var gMessageTimeOut


function onInit() {
    render()
}

function render(filteredBooks) {
    // console.log('Hey and Hello World')
    const books = (!filteredBooks) ? getBooks() : filteredBooks
    var strHTML = books.map(book => {
        return `<tr>
        <td>${book.title}</td>
        <td>${book.price}</td>
        <td>
        <button class="read-btn" data-id="${book.id}" onclick="onReadBook(this)">Read</button>
        <button class="update-btn" data-id="${book.id}" onclick="onUpdateBook(this)">Update</button>
        <button class="delete-btn" data-id="${book.id}" onclick="onRemoveBook(this)">Delete</button>
        </td>
        <td>${book.rating}</td>
        </tr>`
    })
    document.querySelector('.books-list').innerHTML = strHTML.join('')
    renderStat()
}

function onRemoveBook(elBtn) {
    console.log('remove')
    console.log('elbtn', elBtn.dataset.id)
    removeBook(elBtn.dataset.id)

    render()
    renderStat()
    showSuccessMessage('The book was removed successfully.')

}

function onUpdateBook(elBtn) {
    console.log('update')
    console.log('elbtn', elBtn.dataset.id)
    const newPrice = prompt('Enter Your Price:')
    if (newPrice !== null && !isNaN(newPrice) && newPrice.trim() !== '') {
        updatePrice(elBtn.dataset.id, +newPrice)
        render()
        renderStat()
        showSuccessMessage('The book was updated successfully.')
    }
}

function onAddBook() {
    const bookTitle = prompt('Enter The Name Of Your Book')
    if (bookTitle !== null && bookTitle.trim() !== '') {
        const price = prompt('Enter Your Price:')
        if (price !== null && !isNaN(price) && price.trim() !== '') {
            addBook(bookTitle, +price)
            render()
            renderStat()
            showSuccessMessage('The book was added successfully.')
        }
    }
}

function onReadBook(elBtn) {
    const book = readBook(elBtn.dataset.id)
    // console.log('book for read: ', book)
    // const bookModal = JSON.stringify(book, null, 2)
    // console.log('obj book: ', bookModal)
    // document.querySelector('.details').textContent = bookModal
    document.querySelector('.details h2').textContent = book.title
    document.querySelector('.details .book-price').textContent = `price: ${book.price}`
    document.querySelector('.details .book-rating').textContent = `Rating: ${book.rating}`
    document.querySelector('.details img').src = book.imgUrl

    const elModal = document.querySelector('.modal')
    elModal.classList.add('open')

}

function closeModal() {
    const elModal = document.querySelector('.modal.open')
    elModal.classList.remove('open')
}

function onSetFilter(elText) {
    const bookFilter = setFilter(elText)

    render(bookFilter)
}

function onClear() {
    const elInput = document.querySelector('.book-filter input')
    elInput.value = ''

    render()
}

function showSuccessMessage(txt) {
    if (gMessageTimeOut) clearTimeout(gMessageTimeOut)
    const elMessage = document.querySelector('.message-changes')
    elMessage.classList.add('is-visible')
    elMessage.innerText = txt
    gMessageTimeOut = setTimeout(() => {
        elMessage.innerText = ''
        elMessage.classList.remove('is-visible')
    }, 2000)
}

function renderStat() {
    document.querySelector('.stat-expensive').innerText = getExpensiveBookCount()
    document.querySelector('.stat-average').innerText = getAverageBookCount()
    document.querySelector('.stat-cheap').innerText = getCheapBookCount()
}