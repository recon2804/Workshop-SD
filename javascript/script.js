
//==================//
//  DOM elements
//==================//
const sidebarLinks = document.querySelectorAll(".navigation-link")
const newOrderButton = document.querySelector("#new-order")

const searchInput = document.querySelector(".search-engine-input")
const selectorState = document.querySelector(".filter-selector")

const editOrderButton = document.querySelector(".order-option")

const overallOrders = document.getElementById("overall-orders")
const waitingOrders = document.getElementById("waiting-orders")
const inProgressOrders = document.getElementById("inprogress-orders")
const finishedOrders = document.getElementById("finished-orders")

const newOrderForm = document.getElementById("new-order-form")

const modal = document.getElementById('new-order-modal');
const openBtn = document.getElementById('openModal')
const closeBtn = document.getElementById("closeModal")


//==================//
//  Data
//==================//
const orderData = [
    {
        id: "#1042",
        car: "Škoda Octavia",
        repair_status: "V opravě",
    },
    {
        id: "#1041",
        car: "Audi A6",
        repair_status: "Čeká",
    },
    {
        id: "#1040",
        car: "Ford Transit",
        repair_status: "Hotovo",
    },
    {
        id: "#1039",
        car: "Nissan Murano",
        repair_status: "V opravě",
    },
    {
        id: "#1038",
        car: "VW Golf",
        repair_status: "Hotovo",
    },
        {
        id: "#1037",
        car: "Adui TT",
        repair_status: "Čeká",
    },
    {
        id: "#1036",
        car: "VW Polo",
        repair_status: "Hotovo",
    },
    {
        id: "#10435",
        car: "Škoda Rapid",
        repair_status: "Hotovo",
    },
    {
        id: "#1034",
        car: "Škoda Octavia",
        repair_status: "V opravě",
    },
    {
        id: "#1033",
        car: "Škoda Fabia",
        repair_status: "Čeká",
    },
    {
        id: "#1042",
        car: "Škoda Octavia",
        repair_status: "V opravě",
    },
    {
        id: "#1041",
        car: "Audi A6",
        repair_status: "Čeká",
    },
    {
        id: "#1040",
        car: "Ford Transit",
        repair_status: "Hotovo",
    },
    {
        id: "#1039",
        car: "Nissan Murano",
        repair_status: "V opravě",
    },
    {
        id: "#1038",
        car: "VW Golf",
        repair_status: "Hotovo",
    },
        {
        id: "#1037",
        car: "Adui TT",
        repair_status: "Čeká",
    },
    {
        id: "#1036",
        car: "VW Polo",
        repair_status: "Hotovo",
    },
    {
        id: "#10435",
        car: "Škoda Rapid",
        repair_status: "Hotovo",
    },
    {
        id: "#1034",
        car: "Škoda Octavia",
        repair_status: "V opravě",
    },
    {
        id: "#1033",
        car: "Škoda Fabia",
        repair_status: "Čeká",
    }
]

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
//  Card data
//==================//
overallOrders.textContent = orderData.length
waitingOrders.textContent = orderData.filter(data => data.repair_status === "Čeká").length
inProgressOrders.textContent = orderData.filter(data => data.repair_status === "V opravě").length
finishedOrders.textContent = orderData.filter(data => data.repair_status === "Hotovo").length


//==================//
//  Filter
//==================//

searchInput.addEventListener("input", event=> {
    event.preventDefault

    const searchedPrompt = event.target.value

    const filteredOrders = orderData.filter(oneData => oneData.id.includes(searchedPrompt) || oneData.car.includes(searchedPrompt))

    return filteredOrders 
})


//==================//
//  Selector
//==================//

selectorState.addEventListener("input", event => {
    const selectedStatus = selectorState.options[selectorState.options.selectedIndex].textContent

    const selectedOrders = orderData.filter(oneData => oneData.repair_status === selectedStatus)

    //return selectedOrders

    const newTable = document.createElement("p")
    newTable.textContent = `data: ${orderData}`

    tableOrders.appendChild(newTable)
})

//==================//
//  Databse
//==================//

//==================//
//  Form
//==================//
newOrderButton.addEventListener("click", () => {
   modal.showModal()
})

closeBtn.addEventListener("click", () => {
    modal.close()
})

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
        VIN: event.target.elements.VIN.value,
        malfunctionDetail: event.target.elements.malfunctionDetail.value,
        orderDate: event.target.elements.orderDate.value,
        finishedDate: event.target.elements.finishedDate.value,
        orderPrice: event.target.elements.orderPrice.value,
        orderState: event.target.elements.orderState.value,
        orderNotes: event.target.elements.orderNotes.value
        })

    orderDataArrayLS = JSON.stringify(orderDataArray)

    localStorage.setItem("ordersData", orderDataArrayLS)

    newOrderForm.reset()

})

