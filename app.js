const container = document.getElementById('container')
let allproducts = []
fetch('https://fakestoreapi.com/products')
.then(res => res.json())
.then(data => {
    allproducts = data
    
    data.map(item =>{
        container.innerHTML+= `
            <div id="${item.id}" class="border-none shadow-[0_0_40px_#f6f0f0] w-[250px] rounded-[30px] overflow-hidden h-[370px]  border-gray">
            <div>
              <div class="flex justify-center items-center  bg-[#f5eeeee1] overflow-hidden " ><img class="w-[150px] h-[160px] p-3 hover:scale-[1.1] duration-300 ease-in-out " src="${item.image}" alt=""/></div>
                <div class="px-2 ">
                    <p class="text-[1em] mt-3 bg-gradient-to-r from-[#3eaec7] via-[#26668c] to-[#02385a] text-transparent bg-clip-text font-[500] " >${item.title.slice(0,34) }</p>
                    <div class="flex justify-between pt-2 " >
                         <p class="text-[#02385a] font-[500] text-[1.1em] " >${item.category}</p>
                         <p class="bg-gradient-to-r text-[1.1em] from-[#42dcff] via-[#26668c] to-[#02385a] text-transparent bg-clip-text font-[700]" >${item.price}</p>
                    </div>
                    <p class="text-[.8em] pt-1" >${item.description.slice(0,50)}</p>
                </div>
               <div class="px-3 pt-3 flex justify-between" >
                 <buttom class=" bg-[#1585c5]  text-white px-6 rounded-[20px] flex justify-center items-center hover:bg-[#02385a] duration-200 ease-in-out   " >Get</buttom>
                 <p onclick="addsebet(${item.id})" class="bg-[#02385a] text-white rounded-[50%] flex justify-center items-center w-[36px] h-[36px] hover:bg-[#1585c5] duration-200 ease-in-out  " ><i class="fa-solid fa-cart-plus"></i></p>
               </div>
            </div>
        </div>
        `
    })
    
})


//Menubar
const menubar = document.getElementById('menubar')
const mark = document.getElementById('mark')
const overlay = document.getElementById('overlay')
function openmenu(){
    menubar.style.left = '0'
    menubar.style.transition = '1.5s ease-in-out'
   
        mark.classList.remove('fa-bars')
        mark.classList.add('fa-xmark')

    overlay.classList.remove('opacity-0', 'pointer-events-none');
    overlay.classList.add('opacity-70', 'pointer-events-auto');
}
function closemenu(){
     menubar.style.left = '-100%'
     menubar.style.transition = '1.5s ease-in-out'

        mark.classList.remove('fa-xmark')
        mark.classList.add('fa-bars')
       
     overlay.classList.add('opacity-0', 'pointer-events-none');
    overlay.classList.remove('opacity-70', 'pointer-events-auto');
    
}
//Modal
const modal = document.getElementById('modal')
function opensebet(){
    modal.style.display = 'block'
   
}
function closesebet(){
    modal.style.display = 'none'
  
}
// Sebete At
sebet = []
let count = document.getElementById('count')
let productsayi = document.getElementById('productsayi')
function addsebet(id){
    let existproduct = sebet.find(item => item.id === id)
        if(existproduct){
            existproduct.count += 1
        }
        else{
            sebet.push({id : id , count :1})
        }
    
    
    productsayi.innerHTML = sebet.length
    showsebet()
    
  
    
}
let totalpay = document.getElementById('totalpay')
function showsebet(){
    let total = 0
    let inmodal = document.getElementById('inmodal')
    inmodal.innerHTML = sebet.map((item , index )=> {
        const products = allproducts.find(s => s.id === item.id)
        total += products.price * item.count
        return `
             <div class="flex justify-between items-center px-5 mt-6 gap-3">
                <img class=" w-[40px] lg:w-[60px]" src="${products.image}" alt=""/>
                <p>${products.title .slice(0,15)}</p>
                <p class="bg-[#f6f0f0] px-3  pb-1 py-1 rounded-[5px]" > <span onclick = "update(${index} , 'minus')" class="font-[700] text-2xl" >-</span> <span class="text-[#276a8f] font-[700]" > ${products.price * item.count} $</span> <span onclick = "update(${index} , 'plus')" class="font-[700] text-2xl" >+</span> </p>
                <span >Say ${item.count} </span>
                <p onclick="removesebet(${index})" class="cursor-pointer text-[#3ca8c2] font-[500] text-[1.3em]" ><i class="fa-solid fa-square-xmark"></i></p>
                
            </div>
        `
    }).join('')
    totalpay.innerHTML = `
        <p>${total} $</p>
    `
}

function removesebet(index){
    sebet.splice(index , 1)
    if(sebet.length == 0){
        modal.style.display = 'none'
    }
    else{
        productsayi.innerHTML = sebet.length
    }
    showsebet()
}

function update(index , change){
    if(change === 'plus'){
        sebet[index].count += 1
    }
    else if(change === 'minus'){
        if(sebet[index].count > 1){
            sebet[index].count -= 1 
        }

    }
    else{
        sebet.splice(index , 1)
    }
    showsebet()
}