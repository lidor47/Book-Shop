'use strict'

function onInit() {
    render()
}

function render() {
    console.log('Hey and Hello World')
    const books = getBooks()
    var strHTML = books.map(book => {
        return `<tr>
                <td>${book.title}</td>
                <td>${book.price}</td>
                <td>
                    <button class="read-btn" onclick="onRead()">Read</button>
                    <button class="update-btn" onclick="onUpdate()">Update</button>
                    <button class="delete-btn" onclick="onDelete()">Delete</button>
                </td>
            </tr>`
    })
    document.querySelector('.books-list').innerHTML = strHTML.join('')
}
