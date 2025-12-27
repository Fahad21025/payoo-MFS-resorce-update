document.getElementById("addMonyBtn")
    .addEventListener("click", function (event) {
        event.preventDefault();
        const addAmount = InputTypeId("add-amount");
        const pin = InputTypeId("pin");

        const acount = document.getElementById("Acount-number").value;
        const mainBalance = getInnerTextById("main-balance");
        // console.log(typeof (acount));
        // console.log(acount.length);
        // console.log(acount.length);
        if (acount.length === 11) {

            if (pin === 1234) {
                const sum = mainBalance + addAmount;
                setInnerTextIDandValue("main-balance", sum);

                const container = document.getElementById("Transaction-History")
                const div = document.createElement("div");
                div.className = "bg-gray-200 p-4 rounded mt-3"


                let time = new Date();
                 const timeText = document.createElement("p");
                 timeText.innerText = time;
                 timeText.className = "text-sm text-gray-500 mt-1";

                const p = document.createElement("p");
                p.className = "bg-blue-300 pl-5 pr-5 pb-3 mt-3 mb-3 font-red-400"
                p.innerText = `  
               added ${addAmount} tk from ${acount} acount`;
               div.appendChild(timeText);
                div.appendChild(p);
                container.appendChild(div);

                //  let time = newDate().toLocalTimeString();
                //    timeText.innerText = time;
                //  const timeText = document.createElement("p");

                //  timeText.className = "text-sm text-red-200 mt-1";
                // div.appendChild(timeText);


            }
            else {
                alert("please valid pin number");
            }

        }
        else {
            alert("please valid acount number");
        }
    })