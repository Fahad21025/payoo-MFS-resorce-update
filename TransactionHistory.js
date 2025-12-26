document.getElementById("Transaction-HistoryBtn")
    .addEventListener('click', function () {

        handleToggle("addMony-container", "none");
        handleToggle("cashOut-Section", "none");
        handleToggle("Transaction-Container", "block");
    })