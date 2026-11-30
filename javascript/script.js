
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

    let orderBacklog = localStorage.getItem("ordersData")

    let orderBacklogJSON = JSON.parse(orderBacklog)

    orderBacklogJSON.forEach( (oneRecord) => {

        let tableRow = document.createElement("tr")

        tableRow.innerHTML = `
        <td> 1235 </td>
        <td> ${oneRecord.carDetails} </td>
        <td> ${oneRecord.orderState} </td>
        <td><button class="edit-button">...</button>
        `

        tableOrders.appendChild(tableRow)
    })



//==================//
//  Filter
//==================//

searchInput.addEventListener("input", event => {

    const searchedPrompt = event.target.value

    const filteredOrders = orderDataArray.filter(oneOrder => {
        oneOrder.carDetails
        .toLowerCase()
        .includes(searchedPrompt.trim().toLowerCase());

    const selectedStatus = selectorState 
    .options[selectorState.options.selectedIndex]
    .textContent === oneOrder.orderState
    ? true
    : oneOrder.orderState === selectedStatus

    return filteredOrders && selectedStatus;
    })  

})


//==================//
//  Selector
//==================//

/*selectorState.addEventListener("input", () => {
    const selectedStatus = selectorState.options[selectorState.options.selectedIndex].textContent

    const selectedOrders = orderDataArray.filter(oneData => oneData.orderState === selectedStatus)

    return selectedOrders
})*/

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