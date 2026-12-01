let name = document.getElementsByName("name");


function generateName() {
    
    let random = Math.random();
    console.log(random);
    let id = 0;
    if (random > 0.0 && random < 0.19) {
        id = 1;
    } else if (random > 0.19 && random < 0.29) {
        id = 2;
    } else if (random > 0.29 && random < 0.39) {
        id = 3;
    } else if (random > 0.39 && random < 0.49) {
        id = 4;
    } else if (random > 0.49 && random < 0.59) {
        id = 5;
    }


    async function fetchingData() {
        let url = `http://localhost:3000/product`;
        let res = await fetch(url);
        let data = await res.json();

        let dive = data[id].name;

let div = document.createElement("div");

div.innerHTML=`${name} Nick name ${dive}`;
div.className = "nickName";
document.body.appendChild(div);

        console.log(dive);

    }

    fetchingData();


}
//generateName();