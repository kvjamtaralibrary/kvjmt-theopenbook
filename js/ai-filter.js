
function detectAbuse(text){

const banned=[
"porn","sex","xxx","fuck","bitch","abuse"
];

text=text.toLowerCase();

for(let w of banned){
if(text.includes(w)){return true;}
}

return false;

}
