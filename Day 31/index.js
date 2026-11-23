// let arr = ["html" , "css" , "js ", "react"];

// let div = document.createElement("div");

// arr.forEach(ele=>{

// div.innerHTML = div.innerHTML + " " + ele;

// });

// document.body.appendChild(div);


let div = document.createElement("div");
div.id="marvel";
const url  = "http://localhost:3000/product";


async function funData(){

    let data = await fetch(url);
    let res = await data.json();

    printData(res);

}

function printData(data){
data.forEach(element => {
    let item = document.createElement("div");
    item.setAttribute("class", "items");
    item.innerHTML = `
    <h1> Id : ${element.id}</h1>
    <h1> Name : ${element.name}</h1>
    <img src= ${element.image}>
    <h1> Title : ${element.title}
    `;

    let button = document.createElement("Button");
    button.innerText = "Click Me ";
    item.appendChild(button);

    div.appendChild(item);


});
}

    // div.style.backgroundColor = "yellow";
    let img = document.createElement("img");
    img.src='https://tse3.mm.bing.net/th/id/OIP.FiNEka76RxqfiJNdXuucBwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3';

    // div.style.backgroundImage = 'https://tse3.mm.bing.net/th/id/OIP.FiNEka76RxqfiJNdXuucBwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3';

// div.style.backgroundImage = img;
// document.body.style.backgroundImage = 'url(https://wallpaperbat.com/img/217591-minimalist-marvel-wallpaper.jpg)';
// document.body.style.backgroundImage = 'url(https://tse3.mm.bing.net/th/id/OIP.j7VDSgjnQI8U47WO6q3uVQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3)';
document.body.appendChild(div);
funData();