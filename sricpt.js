//select popup box,popup overlay,add button
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton = document.getElementById("add-popup-button")
addpopupbutton.addEventListener("click", function () {
    popupoverlay.style.top = "0%"
    popupbox.style.top = "20%"
})
var cancelbutton = document.getElementById("cancel-popup")
cancelbutton.addEventListener("click", function (event) {
    event.preventDefault()
    popupoverlay.style.top = "-100%"
    popupbox.style.top = "-50%"
})
//select container,add-book,book-title-input,book-author-input,book-describtion-input
var addbutton = document.getElementById("add-book")
var container = document.querySelector(".container")
var booktitleinput = document.getElementById("book-title-input")
var bookauthorinput = document.getElementById("book-author-input")
var bookdescribtioninput = document.getElementById("book-describtion-input")
addbutton.addEventListener("click", function (event) {
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class", "book-container")
    div.innerHTML = `  <h2>${booktitleinput.value}</h2>
            <h4>${bookauthorinput.value}</h4>
            <P>${bookdescribtioninput.value}</P>
            <button onclick="deletebook(event)">delete</button>`

    container.append(div)
    popupoverlay.style.top = "-100%"
    popupbox.style.top = "-50%"
    //CLEAR INPUT FOR NEXT USE
    booktitleinput.value = ""
    bookauthorinput.value = ""
    bookdescribtioninput.value = ""
})
function deletebook(event) {
    event.target.parentElement.remove()
}
