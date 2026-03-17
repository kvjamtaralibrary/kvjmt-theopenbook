
function login(){

const provider=new firebase.auth.GoogleAuthProvider();

firebase.auth().signInWithPopup(provider).then(result=>{

let email=result.user.email;

if(!email.endsWith("@gmail.com") && !email.endsWith("@kvs.gov.in")){
alert("Only Gmail or school accounts allowed");
firebase.auth().signOut();
return;
}

location.href="index.html";

});

}

function logout(){

firebase.auth().signOut();

}
