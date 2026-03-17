
async function submitComment(){

const user=firebase.auth().currentUser;

if(!user){
alert("Please login first");
return;
}

let text=document.getElementById("commentText").value;

if(detectAbuse(text)){
alert("Inappropriate language detected");
return;
}

const ip=await fetch("https://api.ipify.org?format=json").then(r=>r.json());

const comment={
name:user.displayName,
email:user.email,
text:text,
ip:ip.ip,
timestamp:Date.now(),
status:"pending"
};

db.ref("pending_comments").push(comment);

alert("Comment submitted for approval");

}
