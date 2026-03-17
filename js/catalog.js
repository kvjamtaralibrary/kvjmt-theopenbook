
db.ref("books").on("value",snap=>{

const books=snap.val();
const container=document.getElementById("books");

for(let id in books){

let b=books[id];

let div=document.createElement("div");

div.innerHTML=`<h3>${b.title}</h3><p>${b.author}</p>`;

container.appendChild(div);

}

});
