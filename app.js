
let mainInput = document.querySelector("#main-input")
let addText = document.querySelector(".add-text")
let addPlus = document.querySelector(".add-plus")
let mainForm = document.querySelector(".main-form")
let todoUl = document.querySelector(".todo-ul")
let clearBtn = document.querySelector(".clear-btn")
let listIcon = document.querySelector(".list-icon")

addText.addEventListener("click", addTodo)
addPlus.addEventListener("click", returnInput)
clearBtn.addEventListener("click", resetInput)
listIcon.addEventListener("click", filterResult)

let todoCounter = 0

mainForm.addEventListener("submit", preventDefault)

function preventDefault (e) {
    e.preventDefault()
}

function addTodo(e) {
    e.preventDefault()

    if (mainInput.value.trim() === "") return

    let todoUl = document.querySelector(".todo-ul")
    if (!todoUl) {
        todoUl = document.createElement("ul")
        todoUl.className = "todo-ul"
        mainForm.after(todoUl)
    }

    let li = document.createElement("li")
    li.className = "todo-li"

    let form = document.createElement("form")
    form.className = "todo-form"

    todoCounter++

    let number = document.createElement("span")
    number.className = "todo-number"
    number.textContent = `${todoCounter}.`
    number.style.color = "rgba(73, 72, 72, 1)"
    number.style.marginLeft = "20px"

    let input = document.createElement("input")
    input.className = "todo-form-input"
    input.value = mainInput.value
    input.disabled = true

    let button = document.createElement("button")
    button.className = "clear-btn"
    button.type = "button"

    let img = document.createElement("img")
    img.className = "clear-img"
    img.src = "Group 77.svg"

    button.addEventListener("click", () => {
        li.remove()
        if (todoUl.children.length === 0) todoUl.remove()
    })

    todoUl.appendChild(li)
    li.appendChild(form)
    form.appendChild(number)
    form.appendChild(input)
    form.appendChild(button)
    button.appendChild(img)


    mainInput.value = ""
    mainForm.style.display = "none"
}


function returnInput(e) {
    e.preventDefault()
    mainForm.style.display = "block"
}

function resetInput(e) {
    e.preventDefault()
    mainInput.value = ""
}


let isSorted = false



function filterResult(e) {
    e.preventDefault()

    let img = listIcon.querySelector("img")
    let items = Array.from(document.querySelectorAll(".todo-li"))
    let ul = document.querySelector(".todo-ul")

    if (!ul || items.length === 0) return

    items.sort(function (a, b) {
        let A = a.querySelector("input").value.toLowerCase()
        let B = b.querySelector("input").value.toLowerCase()

        if (A > B) {
            return 1
        }

        if (A < B) {
            return -1
        }

        return 0
    })


    if (isSorted) {
        items.reverse()
        img.src = "Group 34.svg"
        img.className = "list-down"
    } else {
        img.src = "Group 90.svg"
        img.className = "list-up"
    }

    ul.innerHTML = ""
    items.forEach((item) => {
        ul.appendChild(item)

    })

    if (isSorted === false) {
        isSorted = true
    } else {
        isSorted = false
    }

}

