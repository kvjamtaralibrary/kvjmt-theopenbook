
db.ref("leaderboard").orderByChild("booksRead").limitToLast(10)
.on("value",snap=>{

const data=snap.val();
const container=document.getElementById("leaderboard");

for(let id in data){

let s=data[id];

let div=document.createElement("div");

div.innerHTML=`${s.name} - ${s.booksRead} books`;

container.appendChild(div);

}

});
