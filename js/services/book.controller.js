'use strict'
var gMessageTimeOut
const gQueryOptions = {
    filterBy: { title: '', minRating: 1 },
    sortBy: {},
    page: { idx: 0, size: 5 }
}


function onInit() {
    readQueryParams()
    renderBookList()
}

function renderBooks(booksList) {
    // console.log('Hey and Hello World')
    const books = (!booksList) ? getBooks() : booksList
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

    renderBookList()
    showSuccessMessage('The book was removed successfully.')

}

function onUpdateBook(elBtn) {
    console.log('update')
    console.log('elbtn', elBtn.dataset.id)
    const newPrice = prompt('Enter Your Price:')
    if (newPrice !== null && !isNaN(newPrice) && newPrice.trim() !== '') {
        updatePrice(elBtn.dataset.id, +newPrice)
        renderBookList()
        showSuccessMessage('The book was updated successfully.')
    }
}

function onAddBook() {
    const bookTitle = prompt('Enter The Name Of Your Book')
    if (bookTitle !== null && bookTitle.trim() !== '') {
        const price = prompt('Enter Your Price:')
        if (price !== null && !isNaN(price) && price.trim() !== '') {
            addBook(bookTitle, +price)
            renderBookList()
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

function renderBookList() {
    const filteredBooks = filterBooks(gQueryOptions.filterBy)
    const sortedBooks = sortBooks(gQueryOptions.sortBy, filteredBooks)
    const pageBounds = getPageBounds(gQueryOptions)
    const paginatedBooks = sortedBooks.slice(pageBounds.start, pageBounds.end)
    renderBooks(paginatedBooks)
}

function onSetFilterBy(filterBy) {
    if (filterBy.title !== undefined) {
        gQueryOptions.filterBy.title = filterBy.title
    }
    else if (filterBy.minRating !== undefined) {
        gQueryOptions.filterBy.minRating = filterBy.minRating
    }
    gQueryOptions.page.idx = 0
    renderBookList()
    setQueryParams()
}

function onSetSortBy() {
    const elSortField = document.querySelector('.sort-by select')
    const elSortDir = document.querySelector('.sort-by .sort-desc')

    const sortField = elSortField.value
    const sortDir = elSortDir.checked ? -1 : 1

    gQueryOptions.sortBy = { [sortField]: sortDir }

    gQueryOptions.page.idx = 0
    renderBookList()
    setQueryParams()

}

function onClearFilters() {
    const elInput = document.querySelector('.book-filter input')
    elInput.value = ''
    const elSelect = document.querySelector('.book-filter select')
    elSelect.value = '1'
    gQueryOptions.filterBy.title = ''
    gQueryOptions.filterBy.minRating = 1
    gQueryOptions.page.idx = 0
    renderBookList()
    setQueryParams()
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

function readQueryParams() {
    const queryParams = new URLSearchParams(window.location.search)
    gQueryOptions.filterBy = {
        title: queryParams.get('title') || '',
        minRating: +queryParams.get('minRating') || 1
    }

    // if (queryParams.get('sortBy')) {
    //     const prop = queryParams.get('sortBy')
    //     const dir = queryParams.get('sortDir')
    //     gQueryOptions.sortBy[prop] = dir
    // }

    // if (queryParams.get('pageIdx')) {
    //     gQueryOptions.page.idx = +queryParams.get('pageIdx')
    //     gQueryOptions.page.size = +queryParams.get('pageSize')
    // }
    renderQueryParams()
}

function renderQueryParams() {

    document.querySelector('.book-filter input[type="text"]').value = gQueryOptions.filterBy.title
    document.querySelector('.book-filter select').value = gQueryOptions.filterBy.minRating

    // const sortKeys = Object.keys(gQueryOptions.sortBy)
    // const sortBy = sortKeys[0]
    // const dir = gQueryOptions.sortBy[sortKeys[0]]

    // document.querySelector('.sort-by select').value = sortBy || ''
    // document.querySelector('.sort-by .sort-desc').checked = (dir === '-1') ? true : false
}

function setQueryParams() {
    const queryParams = new URLSearchParams()

    queryParams.set('title', gQueryOptions.filterBy.title)
    queryParams.set('minRating', gQueryOptions.filterBy.minRating)

    // const sortKeys = Object.keys(gQueryOptions.sortBy)
    // if (sortKeys.length) {
    //     queryParams.set('sortBy', sortKeys[0])
    //     queryParams.set('sortDir', gQueryOptions.sortBy[sortKeys[0]])
    // }

    // if (gQueryOptions.page) {
    //     queryParams.set('pageIdx', gQueryOptions.page.idx)
    //     queryParams.set('pageSize', gQueryOptions.page.size)
    // }

    const newUrl =
        window.location.protocol + "//" +
        window.location.host +
        window.location.pathname + '?' + queryParams.toString()

    window.history.pushState({ path: newUrl }, '', newUrl)
}

function onNextPage() {
    const pageCount = getPageCount(gQueryOptions)
    if (!pageCount) return

    if (gQueryOptions.page.idx === pageCount - 1) {
        gQueryOptions.page.idx = 0
    } else {
        gQueryOptions.page.idx++
    }

    renderBookList()
    setQueryParams()
}

function onPrevPage() {
    const pageCount = getPageCount(gQueryOptions)
    console.log('Current page idx:', gQueryOptions.page.idx)
    if (!pageCount) return
    if (gQueryOptions.page.idx === 0) {
        gQueryOptions.page.idx = pageCount - 1
    } else {
        gQueryOptions.page.idx--
    }
    console.log('Current page idx:', gQueryOptions.page.idx)
    renderBookList()
    setQueryParams()
}