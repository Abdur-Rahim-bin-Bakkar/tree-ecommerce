const cardContainer = document.getElementById("cardContainer")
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
        btncer.className = 'btn w-full btn-outline btn-success catatoribtn';
        btncer.setAttribute('onclick', `clickedCatagoriBtn(${btn.id})`)
        btncer.setAttribute('id', `btnNo${btn.id}`)
        btncer.innerText = btn.category_name;
        // console.log(btn.category_name)
        collectionBtnContainer.appendChild(btncer)
    });


    const cardfatch = await fetch('https://openapi.programming-hero.com/api/plants')
    const cardfatchJson = await cardfatch.json()
    // console.log(cardfatchJson)
    cardfatchJson.plants.forEach(cad => {
        // console.log(cad)
        const cardElo = document.createElement("div");
        cardElo.innerHTML = `
        
        <div class="card p-4 bg-white space-y-3 h-[670px] relative">
                    <img  onclick="detailsfun(${cad.id})" class="w-full h-[350px] rounded-md" src="${cad.image}" alt="" >
                    <h1 class="font-semibold">${cad.name}</h1>
                    <p class="text-[#1F2937]">${cad.description}</p>
                    <div class="flex justify-between">
                        <button class="btn bg-[#DCFCE7] rounded-full btn-sm">${cad.category}</button>
                        <button class="font-bold">${cad.price > 500 ? `<span class="text-[red]">${cad.price}</span>` : `<span class="text-[green]">${cad.price}</span>`}</button>
                    </div>
                    <button onclick="addCardFun(${cad.id})" class="btn w-[200px] mx-auto bg-[#15803D] rounded-full absolute bottom-3 left-[10%]">ADD to Card</button>
                </div>
        `
        cardContainer.appendChild(cardElo)
    })
    lidding.classList.add('hidden')


}
enterTheWebsite()

const clickedCatagoriBtn = async (id) => {
    lidding.classList.remove('hidden')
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
        createCard.innerHTML = ` <div  class="card p-4 bg-white space-y-3 h-[670px] relative">
                    <img onclick="detailsfun(${cad.id})" class="w-full h-[350px] rounded-md" src="${cad.image}" alt="" >
                    <h1 class="font-semibold">${cad.name}</h1>
                    <p class="text-[#1F2937]">${cad.description}</p>
                    <div class="flex justify-between">
                        <button class="btn bg-[#DCFCE7] rounded-full btn-sm">${cad.category}</button>
                        <button  class="font-bold">${cad.price > 500 ? `<span class="text-[red]">${cad.price}</span>` : `<span class="text-[green]">${cad.price}</span>`}</button>
                    </div>
                    <button onclick="addCardFun(${cad.id})" class="btn w-full mx-auto bg-[#15803D] rounded-full">ADD to Card</button>
                </div>
        `
        cardContainer.appendChild(createCard)
    })
    // console.log(catagoriCardJson)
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
                <img src="${detailsJson.plants.image}" alt="" class="w-[250px] mx-auto">
                <h1 class="font-bold text-3xl"${detailsJson.plants.name}</h1>
                <h1 class="font-semibold text-2xl">${detailsJson.plants.category}</h1>
                <p class="text-gray-500">${detailsJson.plants.description} </p>
                <button class="btn ">${detailsJson.plants.price}</button>
            </div>
    
    `
    my_modal_2.showModal()
    // console.log(id)

}

const addCardFun = async (id) => {
    const info = await fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    const infoJson = await info.json()
    const infonames = document.querySelectorAll(".infonames")

    const whitis = Array.from(infonames).find(name => name.innerText === infoJson.plants.name)
    console.log(whitis)
    const cardContainerInfo = document.getElementById("cardContainerInfo")
    const total = document.getElementById("total")
    total.innerText = ''
    const cardItem = document.createElement("div")
    if (!whitis) {
        cardItem.innerHTML = `
     <div class="bg-[#F0FDF4] p-3 flex justify-between rounded-md">
                    <div class="">
                        <h2 class="font-bold infonames" >${infoJson.plants.name}</h2>
                        <p><span class="priceParProduct">${infoJson.plants.price}</span> <span class="count"> x 1</span></p>
                    </div>
                </div>
    `
        cardContainerInfo.appendChild(cardItem)
    }


    const priceParProducts = document.querySelectorAll(".priceParProduct")
    let totalPrice = 0;
    priceParProducts.forEach(price => {
        totalPrice += Number(price.innerText);
        // console.log(typeof )
        // console.log(infoJson.plants.price)
    })
    total.innerText = totalPrice;
}



