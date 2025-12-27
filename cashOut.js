document.getElementById("cashOutBtn")
  .addEventListener('click', function (event) {
    event.preventDefault();
    const acountN = document.getElementById("AcountNumber").value;
    const cashOut = InputTypeId("withdraw-amount");
    const pin = InputTypeId("cashOutPin");
    const acount = getInnerTextById("main-balance");


    if (acountN.length === 11) {
      if (pin === 1234 && acount >= cashOut) {
        const sub = acount - cashOut;
        setInnerTextIDandValue("main-balance", sub);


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
               cashOut ${cashOut} tk from ${acountN} acount`;
        div.appendChild(timeText);
        div.appendChild(p);
        container.appendChild(div);
      }
      else {
        alert("plese valid pin and amount");
      }
    }
    else {
      alert("plese valid acount number");
    }
  })

