let totalItems = 4

const form = document.querySelector("form")
const input = document.getElementById("new-item-input")
const allItems = document.getElementsByClassName("item")
const listItems = document.querySelector(".list-items")
const allDeleteButtons = document.getElementsByClassName("delete-button")
const removedItemAlert = document.getElementById("removed-item-alert")
const closeRemovedItemAlert = document.getElementById("close-removed-item-alert")

form.addEventListener("submit", (event) => {
    event.preventDefault()

    if(input.value == "") {
        return alert("Coloque algum valor para enviar o formulario")
    } else {
        const newItem = createNewItem(input)

        listItems.append(newItem)
    }
})

for(let i = 0; i < allItems.length; i++) {
    addEventListenerInItem(allDeleteButtons[i])
}

closeRemovedItemAlert.addEventListener("click", (event) => {
    removedItemAlert.style.display = "none"
})

function createNewItem(input) {
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"

    const label = document.createElement("label")
    label.textContent = input.value

    const button = document.createElement("button")
    button.classList.add("delete-button")
    const imageButton = document.createElement("img")
    imageButton.src = "./icons/delete-02-stroke-rounded.svg"
    imageButton.alt = "Ícone de lixo"

    button.append(imageButton)

    const newItem = document.createElement("div")
    newItem.id = "item-" + String(totalItems + 1)
    totalItems += 1
    newItem.classList.add("item")

    newItem.append(checkbox)
    newItem.append(label)
    newItem.append(button)

    addEventListenerInItem(button)

    return newItem
}

function addEventListenerInItem(deleteButton) {
    deleteButton.addEventListener("click", (event) => {
        if(confirm("Tem certeza que deseja excluir esse item?")) {
            const fatherDiv = event.currentTarget.parentElement
            fatherDiv.remove()
            removedItemAlert.style.display = "flex"
        }
    })
}