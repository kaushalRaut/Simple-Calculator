const valGet=document.querySelectorAll("button");
const inputElmt=document.getElementById("calValue");
for(let i=0; i<valGet.length; i++){
    valGet[i].addEventListener("click",()=>{
        const getVal=valGet[i].textContent;
        if(getVal=="C"){
            clearInput();
        }else if(getVal=="="){
            calResult();
        }else{
            runresult(getVal);
        }
    })
}
function clearInput(){
    inputElmt.value="";
}
function calResult(){
    inputElmt.value=eval(inputElmt.value)
}
function runresult(getVal){
    inputElmt.value += getVal;
}

