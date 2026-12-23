'use strict'
var gMessageTimeOut
const gQueryOptions = {
    filterBy: { title: '', minRating: 1 },
    sortBy: {},
    page: { idx: 0, size: 5 },
    bookId: null
}
var gBookToEdit
var gRatingToEdit


// TODO: Sync URL and modal state on browser Back/Forward navigation
function onInit() {
    getBooks()
    const bookId = readQueryParams()
    renderBookList()
    if (bookId) onReadBook(bookId)
}

function onAddBook() {
    const elModal = document.querySelector('.book-edit-modal')
    elModal.showModal()
}

function onUpdateBook(bookId) {
    const book = getBookById(bookId)
    if (!book) return
    const elForm = document.querySelector('.book-edit-modal form')
    const elTitle = elForm.querySelector('input[type="text"]')
    const elPrice = elForm.querySelector('input[type="number"]')
    const elRating = elForm.querySelector('.rating-edit')
    elRating.classList.remove('hidden')
    const elRatingSpan = elForm.querySelector('.rating-edit .rating-num')
    const elH2 = elForm.querySelector('h2')

    elH2.innerText = 'Update Book'
    elTitle.value = book.title
    elPrice.value = book.price
    elRatingSpan.innerText = book.rating

    gBookToEdit = book
    gRatingToEdit = book.rating

    const elModal = document.querySelector('.book-edit-modal')
    elModal.showModal()
}

function onEditBook(bookId) {
    closeModal()
    onUpdateBook(bookId)
}

function onIncreaseRating(num) {
    console.log('success')
    if (gRatingToEdit < num) gRatingToEdit++
    renderRating()

}

function onDowngradeRating(num) {
    if (gRatingToEdit > num) gRatingToEdit--
    renderRating()
}

function renderRating() {
    const elForm = document.querySelector('.book-edit-modal form')
    const elRating = elForm.querySelector('.rating-edit .rating-num')
    elRating.innerText = gRatingToEdit
}

function onRemoveBook(elBtn) {
    console.log('remove')
    console.log('elbtn', elBtn.dataset.id)
    removeBook(elBtn.dataset.id)

    renderBookList()
    showSuccessMessage('The book was removed successfully.')

}

function onReadBook(bookId) {
    const book = getBookById(bookId)
    console.log('bookID: ', bookId)
    if (!book) return
    gQueryOptions.bookId = bookId
    // console.log('book for read: ', book)
    // const bookModal = JSON.stringify(book, null, 2)
    // console.log('obj book: ', bookModal)
    // document.querySelector('.details').textContent = bookModal
    document.querySelector('.details h2').textContent = book.title
    document.querySelector('.details .book-price').textContent = `price: ${book.price}`
    document.querySelector('.details .book-rating').textContent = `Rating: ${book.rating}/5`
    document.querySelector('.details img').src = book.imgUrl

    const elModal = document.querySelector('.modal')
    elModal.classList.add('open')
    setQueryParams()
}

function closeModal() {
    const elModal = document.querySelector('.modal.open')
    elModal.classList.remove('open')
    gQueryOptions.bookId = null
    setQueryParams()
}

function onSaveBook(ev) {
    const elForm = document.querySelector('.book-edit-modal form')
    const elTitle = elForm.querySelector('input[type="text"]')
    const elPrice = elForm.querySelector('input[type="number"]')

    const title = elTitle.value

    if (title.trim() === '') {
        ev.preventDefault()
    }
    else {
        const price = +elPrice.value
        if (!isNaN(price) && elPrice.value !== '') {
            if (gBookToEdit) {
                updateBook(gBookToEdit.id, title, price, gRatingToEdit)
                var message = 'The book was updated successfully.'
            } else {
                addBook(title, price)
                message = 'The book was added successfully.'
            }
            renderBookList()
            showSuccessMessage(message)
        }
    }
}

function onCloseBookEditModal() {
    document.querySelector('.book-edit-modal').close()
}

function resetBookEditModal() {
    const elForm = document.querySelector('.book-edit-modal form')
    elForm.reset()
    const elRating = elForm.querySelector('.rating-edit')
    elRating.classList.add('hidden')
    const elH2 = elForm.querySelector('h2')
    elH2.innerText = 'Add Book'
    gBookToEdit = null
    gRatingToEdit = null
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

function onSortByHeader(sortField) {
    const sortDir = gQueryOptions.sortBy[sortField] === 1 ? -1 : 1

    gQueryOptions.sortBy = { [sortField]: sortDir }
    gQueryOptions.page.idx = 0
    renderBookList()
    setQueryParams()
    renderQueryParams()
}

function renderPlusOrMinus() {
    const elThs = document.querySelectorAll('[data-sort]')
    elThs.forEach((elTh) => {
        elTh.innerText = elTh.dataset.sort
        if (gQueryOptions.sortBy[elTh.dataset.sort] === 1) {
            elTh.innerText = `+${elTh.dataset.sort}`
        } else if (gQueryOptions.sortBy[elTh.dataset.sort] === -1) {
            elTh.innerText = `-${elTh.dataset.sort}`
        }
    })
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

function onPageNumber(pageIdx) {
    gQueryOptions.page.idx = pageIdx
    renderBookList()
    setQueryParams()
}

function readQueryParams() {
    const queryParams = new URLSearchParams(window.location.search)
    gQueryOptions.filterBy = {
        title: queryParams.get('title') || '',
        minRating: +queryParams.get('minRating') || 1
    }

    if (queryParams.get('sortBy')) {
        const prop = queryParams.get('sortBy')
        const dir = queryParams.get('sortDir')
        gQueryOptions.sortBy[prop] = +dir
    }

    if (queryParams.get('pageIdx')) {
        gQueryOptions.page.idx = +queryParams.get('pageIdx')
        if (queryParams.get('pageSize')) {
            gQueryOptions.page.size = +queryParams.get('pageSize')
        }
    }

    renderQueryParams()
    return queryParams.get('bookId')
}

function setQueryParams() {
    const queryParams = new URLSearchParams()

    queryParams.set('title', gQueryOptions.filterBy.title)
    queryParams.set('minRating', gQueryOptions.filterBy.minRating)

    const sortKeys = Object.keys(gQueryOptions.sortBy)
    if (sortKeys.length) {
        queryParams.set('sortBy', sortKeys[0])
        queryParams.set('sortDir', gQueryOptions.sortBy[sortKeys[0]])
    }

    if (gQueryOptions.page) {
        queryParams.set('pageIdx', gQueryOptions.page.idx)
        queryParams.set('pageSize', gQueryOptions.page.size)
    }

    if (gQueryOptions.bookId) {
        queryParams.set('bookId', gQueryOptions.bookId)
    }

    const newUrl =
        window.location.protocol + "//" +
        window.location.host +
        window.location.pathname + '?' + queryParams.toString()

    window.history.pushState({ path: newUrl }, '', newUrl)
}

function renderQueryParams() {

    document.querySelector('.book-filter input[type="text"]').value = gQueryOptions.filterBy.title
    document.querySelector('.book-filter select').value = gQueryOptions.filterBy.minRating

    const sortKeys = Object.keys(gQueryOptions.sortBy)
    const sortBy = sortKeys[0]
    const dir = gQueryOptions.sortBy[sortKeys[0]]

    document.querySelector('.sort-by select').value = sortBy || ''
    document.querySelector('.sort-by .sort-desc').checked = (dir === -1)
    document.querySelector('.sort-by .sort-asce').checked = (dir === 1)
}

function renderBookList() {
    const filteredBooks = filterBooks(gQueryOptions.filterBy)
    const sortedBooks = sortBooks(gQueryOptions.sortBy, filteredBooks)
    const pageBounds = getPageBounds(gQueryOptions)
    const paginatedBooks = sortedBooks.slice(pageBounds.start, pageBounds.end)
    renderBooks(paginatedBooks)
    renderPlusOrMinus()
    renderPageButtons(gQueryOptions)
}

function renderBooks(booksList) {
    var strHTML = booksList.map(book => {
        return `<tr>
        <td>${book.title}</td>
        <td>${book.price}</td>
        <td>
        <button class="read-btn" data-id="${book.id}" onclick="onReadBook(this.dataset.id)">Read</button>
        <button class="update-btn" data-id="${book.id}" onclick="onUpdateBook(this.dataset.id)">Update</button>
        <button class="delete-btn" data-id="${book.id}" onclick="onRemoveBook(this)">Delete</button>
        </td>
        <td>${getRatingStars(book.rating)}${book.rating}/5</td>
        </tr>`
    })
    document.querySelector('.books-list').innerHTML = strHTML.join('')
    renderStat()
}

function renderStat() {
    document.querySelector('.stat-expensive').innerText = getExpensiveBookCount()
    document.querySelector('.stat-average').innerText = getAverageBookCount()
    document.querySelector('.stat-cheap').innerText = getCheapBookCount()
}

function renderPageButtons(options) {
    const pageCount = getPageCount(options)
    var strHTML = ''
    for (var i = 0; i < pageCount; i++) {
        const activeClass = options.page.idx === i ? 'class="active"' : ''
        strHTML += `<button title="page ${i + 1}" ${activeClass} onclick = "onPageNumber(${i})" >${i + 1}</button >`
    }
    document.querySelector('.advanced-pagination').innerHTML = strHTML
}

function getRatingStars(rating) {
    const star = '⭐'
    return star.repeat(rating)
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