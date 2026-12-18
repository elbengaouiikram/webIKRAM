class user{
    constructor(level,imageURL,points,name,description,color,linkedinURL){
        this.level=level;
        this.imageURL=imageURL;
        this.points=points;
        this.name=name;
        this.description=description;
        this.color=color;
        this.linkedinURL=linkedinURL;

    }
}
const ikram = new user(
     22,
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
    99999,
    "ikram",
    "orem ipsumpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar",
    "#1a9161",
    "https://www.linkedin.com/in/your-username/",
)
const mama = new user(
     33,
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
    88888,
    "mama",
    "orem ipsumpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar",
    "#d823a8",
    "https://www.linkedin.com/in/your-username/",
)
const ann = new user(
     44,
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
    77777,
    "ann",
    "orem ipsumpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar",
    "#eff31e",
    "https://www.linkedin.com/in/your-username/",
)
const papa = new user(
     55,
    "https://cdn-icons-png.flaticon.com/512/147/147144.png",
    66666,
    "papa",
    "orem ipsumpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar",
    "#2315f4",
    "https://www.linkedin.com/in/your-username/",
)

const alluser=[];
alluser.push(ikram);
alluser.push(mama);
alluser.push(ann);
alluser.push(papa);
console.log(alluser)

function adduserCardtoDom(user) {
    //const cardcontainer = document.getElementById("card-container");
    const $cardcontainer= $("#card-container");
    //cardcontainer.innerHTML += 
    $cardcontainer.append(
    `
    <div class="card">
        <div class="left blue" style="background-color: ${user.color}">
            <p>${user.level}</p>

            <img src="${user.imageURL}" alt="${user.name}">

            <p id="user-point-${user.name}"  class="user-point">${user.points} points </p>
        </div>
            <div class="flex-wrap">
                <button class="plus-minus-button"onclick="decrementPoints('${user.name}')">-</button>

                <button class="plus-minus-button" onclick="incrementPoints('${user.name}')">+</button>
            </div>
        

        <div class="right">
            <h2>${user.name}</h2>

            <p>${user.description}</p>

            <a href="${user.linkendinURL}" target="_blank" rel="noopener noreferrer">
                in
            </a>
        </div>
    </div>
`)



}    
function renderuserstoDom(userlist){
   // document.getElementById("card-container").innerHTML="";
    $("#card-container").empty();
    for (const user of userlist){
        adduserCardtoDom(user);
    }
}
renderuserstoDom (alluser)

function incrementPoints (name){
    const user= alluser.find((use)=>user.name === name);
    user.points +=1;
//    document.getElementById(`user-point-${user.name}`).textcontent =`${user.name}points`;
 $(`#user-point-${user.name}`).text(`${user.points} points`);
}
function decrementPoints (name){
    const user= alluser.find((use)=>user.name === name);
     user.points -=1;
 $(`#user-point-${user.name}`).text(`${user.points} points`);


   // document.getElementById(`user-point-${user.name}`).textcontent =`${user.name}points`;
}

renderuserstoDom (alluser)
function sortUsers() {
  const property = document.getElementById("sortBy").value;
  //const  $property= $("#sortBy").val();

    alluser.sort((a, b) => {
        if (a[property] > b[property]) return 1;
        if (a[property] < b[property]) return -1;
        return 0;
    });

    renderuserstoDom(alluser);
}