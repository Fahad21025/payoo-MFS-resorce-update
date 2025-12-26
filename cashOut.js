document.getElementById("cashOutBtn")
.addEventListener('click', function(event){
  event.preventDefault();
 const acountN = document.getElementById("AcountNumber").value;
 const cashOut = InputTypeId("withdraw-amount");
 const pin = InputTypeId("cashOutPin");
   const acount = getInnerTextById("main-balance");


 if(acountN.length === 11){
    if(pin === 1234 && acount >= cashOut){
     const sub = acount - cashOut;
      setInnerTextIDandValue("main-balance",sub);
    }
    else {
        alert("plese valid pin and amount");
    }
 }
   else {
        alert("plese valid acount number");
    }
})

