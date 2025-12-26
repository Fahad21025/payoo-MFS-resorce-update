document.getElementById("cashOut-Section").style.display = "none";
document.getElementById("Transaction-Container").style.display = "none";

document.getElementById("addMony-btn").addEventListener('click', function(){
handleToggle("addMony-container","block");
handleToggle("cashOut-Section","none");
handleToggle("Transaction-Container","none");
})
document.getElementById("cashOut-btn").addEventListener('click', function(){
handleToggle("addMony-container","none");
handleToggle("cashOut-Section","block");
handleToggle("Transaction-Container","none");
})

document.getElementById("Transaction-History").addEventListener('click', function(){
handleToggle("addMony-container","none");
handleToggle("cashOut-Section","none");
handleToggle("Transaction-Container","block");
})


function handleToggle(id, status){
    document.getElementById(id).style.display = status; 

}