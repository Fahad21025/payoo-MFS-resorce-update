document.getElementById("login-btn")
.addEventListener('click', function(event){
    event.preventDefault();
    const AcountNumber = document.getElementById("Acount-number").value
    const pin = document.getElementById("pin").value
//    console.log(typeof pin)
    
    if(AcountNumber.length === 11){
        if(parseInt(pin) === 1234){
            
            window.location.href = "main.html"
        }
        else{
            alert("pin thik nai")
        }
    }
    else {
        alert("need valid acount number")
    }


})