
//==================//
//  DOM elements
//==================//
const sidebarLinks = document.querySelectorAll(".navigation-link")
const newOrderButton = document.querySelector("#new-order")

const searchInput = document.querySelector(".search-engine-input")
const selectorState = document.querySelector(".filter-selector")

const overallOrders = document.getElementById("overall-orders")
const waitingOrders = document.getElementById("waiting-orders")
const inProgressOrders = document.getElementById("inprogress-orders")
const finishedOrders = document.getElementById("finished-orders")

const tableOrders = document.querySelector(".table-orders")
const dataTable = document.getElementById("data-table")

const newOrderForm = document.getElementById("new-order-form")

const modal = document.getElementById('new-order-modal');
const openBtn = document.getElementById('openModal')
const closeBtn = document.getElementById("closeModal")

const modalEdit = document.getElementById(`edit-order`)
const closeModalEdit = document.getElementById(`close-modal-edit`)

//==================//
//  Active link sidebar
//==================//
sidebarLinks.forEach( (oneLink) => {
    oneLink.addEventListener("click", event => {
        sidebarLinks.forEach( (oneLink) => {
            oneLink.classList.remove("is-active")
        })

        oneLink.classList.add("is-active")
})
    
}) 


//==================//
//  Form
//==================//
newOrderButton.addEventListener("click", () => {
   modal.showModal()
})

closeBtn.addEventListener("click", () => {
    modal.close()
})

//==================//
//  Databse
//==================//

if(localStorage.getItem("ordersData") === null) {
    var orderDataArray = []
} else {
    orderDataArray = JSON.parse(localStorage.getItem("ordersData"))
}

newOrderForm.addEventListener("submit", event => {
    event.preventDefault()

    orderDataArray.push(
        {
        customerName: event.target.elements.customerName.value,
        carDetails: event.target.elements.carDetails.value,
        registerPlate: event.target.elements.registerPlate.value,
        VIN: event.target.elements.vin.value,
        malfunctionDetail: event.target.elements.malfunctionDetail.value,
        orderDate: event.target.elements.orderDate.value,
        finishedDate: event.target.elements.finishedDate.value,
        orderPrice: event.target.elements.orderPrice.value,
        orderState: event.target.elements.orderState.value,
        orderNotes: event.target.elements.orderNotes.value
        })

    let orderDataArrayLS = JSON.stringify(orderDataArray)

    localStorage.setItem("ordersData", orderDataArrayLS)

    newOrderForm.reset()

})


//==================//
//  Filter
//==================//
const orderBacklog = localStorage.getItem("ordersData")
const orderBacklogJSON = JSON.parse(orderBacklog) || []

const renderOrders = ( (ordersToRender) => {
    tableOrders.innerHTML = "";


    if (ordersToRender.length === 0) {
        tableOrders.innerHTML = `<tr> Žádné objednávky neodpovídají zadání. </tr>`
        
        return
    }

    ordersToRender.forEach( (oneOrder) => {
        const tableRow = document.createElement("tr")

        tableRow.innerHTML = `
        <td> 1235 </td>
        <td> ${oneOrder.carDetails} </td>
        <td> ${oneOrder.orderState} </td>
        <td><button class="edit-button">...</button>
        `

        tableOrders.appendChild(tableRow)
    })
})

const filterOrders = () => {
    const searchedPrompt = searchInput.value.trim().toLowerCase()
    const selectedStatus = selectorState.value;

    const finalOrders = orderDataArray.filter( (oneOrder) => {
        const textMatch = oneOrder.carDetails.toLowerCase().includes(searchedPrompt);
        const statusMatch = selectedStatus === "all"|| oneOrder.state === selectedStatus

        return textMatch && statusMatch
    })

    renderOrders(finalOrders)
}

searchInput.addEventListener("input", filterOrders)
selectorState.addEventListener("change", filterOrders)

renderOrders(orderDataArray)

//==================//
//  Edit orders
//==================//

const editOrderButton = document.querySelectorAll(".edit-button")

editOrderButton.forEach( (editButton) => {
    editButton.addEventListener("click", () => {
    modalEdit.showModal()
})
})

closeModalEdit.addEventListener("click", () => {
    modalEdit.close()
})

//==================//
//  Card data
//==================//
overallOrders.textContent = orderDataArray.length
waitingOrders.textContent = orderDataArray.filter(data => data.orderState === "Čeká").length
inProgressOrders.textContent = orderDataArray.filter(data => data.orderState === "V opravě").length
finishedOrders.textContent = orderDataArray.filter(data => data.orderState === "Hotovo").length