let img=document.querySelector('img');
let arr=["./media/f1.jpeg","./media/f2.jpeg","./media/f3.jpeg","./media/f4.jpeg"];
let i=0
setInterval(()=>{
    i++;
    img.src=arr[i];
    if(i==arr.length-1){
        i=0;
    }
},3000);

let addtocart=document.getElementsByClassName('atc');
let add=document.getElementById('add');
   let count=0;
for(let i=0;i<addtocart.length;i++){
 
addtocart[i].addEventListener('click',()=>{
    count++;
    add.innerHTML=count;
})
}




let all = document.getElementById('btn-all');
let vegetables = document.getElementById('btn-veg');
let fruits = document.getElementById('btn-fruits');
let juices = document.getElementById('btn-juice');
let dry = document.getElementById('btn-dry');

let products = document.querySelectorAll('.product');


// function to filter
function filterProduct(category) {

    products.forEach(product => {

        let type = product.querySelector('h2').innerText.trim().toLowerCase();

        if (category === "all" || type === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}


// events
all.addEventListener('click', () => {
    filterProduct("all");
    all.style.backgroundColor = "orange";
    vegetables.style.backgroundColor = "";
    fruits.style.backgroundColor = "";
    juices.style.backgroundColor = "";
    dry.style.backgroundColor = "";
});

vegetables.addEventListener('click', () => {
    filterProduct("vegetables");
    vegetables.style.backgroundColor = "orange";
    all.style.backgroundColor = "";
    fruits.style.backgroundColor = "";
    juices.style.backgroundColor = "";
    dry.style.backgroundColor = "";
});

fruits.addEventListener('click', () => {
    filterProduct("fruits");
    fruits.style.backgroundColor = "orange";
    all.style.backgroundColor = "";
    vegetables.style.backgroundColor = "";
    juices.style.backgroundColor = "";
    dry.style.backgroundColor = "";
});

juices.addEventListener('click', () => {
    filterProduct("juice");
    juices.style.backgroundColor = "orange";
    all.style.backgroundColor = "";
    vegetables.style.backgroundColor = "";
    fruits.style.backgroundColor = "";
    dry.style.backgroundColor = "";
});

dry.addEventListener('click', () => {
    filterProduct("dry fruits");
    dry.style.backgroundColor = "orange";
    all.style.backgroundColor = "";
    vegetables.style.backgroundColor = "";
    fruits.style.backgroundColor = "";
    juices.style.backgroundColor = "";
});



let leftBtn = document.getElementById("left");
let rightBtn = document.getElementById("right");

let container = document.querySelector(".orgpro");

rightBtn.addEventListener("click", function(){
    container.scrollLeft += 370;
  
});

leftBtn.addEventListener("click", function(){
    container.scrollLeft -= 370;
    
});

left1=document.getElementById('left1');
right1=document.getElementById('right1');
let content=document.querySelector('.feedback');

left1.addEventListener('click',()=>{
    content.scrollLeft-=370;
    
})
right1.addEventListener('click',()=>{
    content.scrollLeft+=370;
})

let keyword=document.getElementById("keyword");
let img1=document.querySelector('.image');
keyword.addEventListener("click",()=>{
    let div=document.createElement('div');
    div.style.height="90vh";
    div.style.width="90vw";
    div.style.backgroundColor="white";
    img1.append(div);

})
let up=document.querySelector('.up');
up.addEventListener('click',()=>{
    
})