const cardContainer = document.getElementById("cardContainer")
const myCardContainer = document.getElementById("myCardContainer")
const lidding = document.getElementById("lidding")
async function enterTheWebsite() {
    lidding.classList.remove('hidden')
    const btns = document.querySelectorAll(".catatoribtn");
    btns.forEach(btn => {
        btn.classList.add('btn-outline')
    })
    document.getElementById("allbtn").classList.remove('btn-outline')
    lidding.classList.remove('hidden')
    cardContainer.innerHTML = ''
    const collectionBtnContainer = document.getElementById("collectionBtnContainer")
    const res = await fetch('https://openapi.programming-hero.com/api/categories');
    const jsondata = await res.json()
    jsondata.categories.forEach(btn => {
        const btncer = document.createElement('button')
        btncer.className = 'btn btn-outline btn-success catatoribtn';
        btncer.setAttribute('onclick', `clickedCatagoriBtn(${btn.id})`)
        btncer.setAttribute('id', `btnNo${btn.id}`)
        btncer.innerText = btn.category_name;
        collectionBtnContainer.appendChild(btncer)
    });
    const cardfatch = await fetch('https://openapi.programming-hero.com/api/plants')
    const cardfatchJson = await cardfatch.json()
    cardfatchJson.plants.forEach(cad => {
        const cardElo = document.createElement("div");
        cardElo.innerHTML = `      
        <div class="card p-4 bg-white space-y-3 relative">
                    <img  onclick="detailsfun(${cad.id})" class="w-full h-[350px] rounded-md cursor-pointer  object-cover" src="${cad.image}" alt="" >
                    <h1 class="font-semibold">${cad.name}</h1>
                    <p title="${cad.description}" class="text-[#1F2937] line-clamp-2">${cad.description}</p>
                    <div class="flex justify-between">
                        <button class="btn bg-[#DCFCE7] rounded-full btn-sm">${cad.category}</button>
                        <button class="font-bold">${cad.price > 500 ? `<span class="text-[red]">${cad.price}</span>` : `<span class="text-[green]">${cad.price}</span>`}</button>
                    </div>
                    <button onclick="addCardFun(${cad.id})" class="btn w-[200px] mx-auto bg-[#15803D] rounded-full ">ADD to Card</button>
                </div>
        `
        cardContainer.appendChild(cardElo)
    })
    lidding.classList.add('hidden')
}
enterTheWebsite()
const clickedCatagoriBtn = async (id) => {
    lidding.classList.remove('hidden')
    switchHome()
    const btns = document.querySelectorAll(".catatoribtn");
    btns.forEach(btn => {
        btn.classList.add('btn-outline')
    })
    const solidBtn = document.getElementById(`btnNo${id}`);
    solidBtn.classList.remove('btn-outline')

    cardContainer.innerHTML = ''
    const catagoriCard = await fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    const catagoriCardJson = await catagoriCard.json()
    catagoriCardJson.plants.forEach(cad => {
        // console.log(cad)
        const createCard = document.createElement('div')
        createCard.innerHTML = ` <div  class="card p-4 bg-white space-y-3 relative">
                    <img onclick="detailsfun(${cad.id})" class="w-full h-[350px] rounded-md cursor-pointer  object-cover" src="${cad.image}" alt="" >
                    <h1 class="font-semibold">${cad.name}</h1>
                    <p title="${cad.description}" class="text-[#1F2937] line-clamp-2">${cad.description}</p>
                    <div class="flex justify-between">
                        <button class="btn bg-[#DCFCE7] rounded-full btn-sm">${cad.category}</button>
                        <button  class="font-bold">${cad.price > 500 ? `<span class="text-[red]">${cad.price}</span>` : `<span class="text-[green]">${cad.price}</span>`}</button>
                    </div>
                    <button onclick="addCardFun(${cad.id})" class="btn w-full mx-auto bg-[#15803D] rounded-full">ADD to Card</button>
                </div>
        `
        cardContainer.appendChild(createCard)
    })
    lidding.classList.add('hidden')
}
const detailsfun = async (id) => {
    const details = await fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    const detailsJson = await details.json()
    console.log(detailsJson)
    const modalContainContainer = document.getElementById("modalContainContainer")
    modalContainContainer.innerHTML = ''
    modalContainContainer.innerHTML = ` 
    <div class="card space-y-4">
                <img src="${detailsJson.plants.image}" alt="" class="w-[250px] mx-auto ">
                <h1 class="font-bold text-3xl"${detailsJson.plants.name}</h1>
                <h1 class="font-semibold text-2xl">${detailsJson.plants.category}</h1>
                <p class="text-gray-500">${detailsJson.plants.description} </p>
                <button class="btn " onclick="addCardFun(${id})">Add this product only fot ${detailsJson.plants.price} Taka</button>
            </div>
    `
    my_modal_2.showModal()

}
const addCardFun = async (id) => {
    const info = await fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    const infoJson = await info.json()
    const infonames = document.querySelectorAll(".infonames")
    const whitis = Array.from(infonames).find(name => name.innerText === infoJson.plants.name)
    const cardContainerInfo = document.getElementById("cardContainerInfo")
    const total = document.getElementById("total")
    total.innerText = ''
    const cardItem = document.createElement("div")
    Array.from(infonames).forEach(itme => {
        if (itme.innerText === infoJson.plants.name) {
        }
    })
    if (!whitis) {
        cardItem.innerHTML = `
     <div class="bg-[#F0FDF4] p-3 flex justify-between rounded-md addtodelete">
                    <div class="">
                        <h2  class="font-bold infonames" >${infoJson.plants.name}</h2>
                        <p><span id="price${id}" class="priceParProduct">${infoJson.plants.price}</span> X <span id="count${id}" class="count">  1</span></p>
                    </div>
                    <img src="${infoJson.plants.image}" class="w-10" />
                    <p class="cursor-pointer" id="delete${id}">X</p>
                </div>
    `
        cardContainerInfo.appendChild(cardItem)
    }
    else if (whitis) {
        let price = document.getElementById(`price${id}`)
        price.innerText = Number(price.innerText) + infoJson.plants.price
        let count = document.getElementById(`count${id}`)
        count.innerText = Number(count.innerText) + 1;
    }
    function totalPriceFun() {
        const priceParProducts = document.querySelectorAll(".priceParProduct")
        let totalPrice = 0;
        priceParProducts.forEach(price => {
            totalPrice += Number(price.innerText);
        })
        total.innerText = totalPrice;
    }
    totalPriceFun()
    document.getElementById(`delete${id}`).addEventListener("click", (e) => {
        let deleteElo = e.target.closest(".addtodelete");
        deleteElo.remove()
         totalPriceFun()
    })
}
function switchSection(e){
    cardContainer.classList.add('hidden')
    myCardContainer.classList.remove('hidden')
    e.target.classList.add('bg-white')
}
function switchHome(){
    cardContainer.classList.remove('hidden')
    myCardContainer.classList.add('hidden')
}



