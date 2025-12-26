document.getElementById("addMonyBtn")
    .addEventListener("click", function (event) {
        event.preventDefault();
        const addAmount = InputTypeId("add-amount");
        const pin = InputTypeId("pin");

        const acount = document.getElementById("Acount-number").value;
        const mainBalance = getInnerTextById("main-balance");
        console.log(typeof (acount));
        console.log(acount.length);
        console.log(acount.length);
        if (acount.length === 11) {

            if (pin === 1234) {
                const sum = mainBalance + addAmount;
                setInnerTextIDandValue("main-balance", sum);

                const container = document.getElementById("Transaction-History")
                const p = document.createElement("p");
                p.innerText = `  
               added ${addAmount} from ${acount}
                 
              `
                container.appendChild(p);

            }
            else {
                alert("please valid pin number");
            }

        }
        else {
            alert("please valid acount number");
        }
    })