let input =document.querySelector(".int-search");
let main = document.querySelector(".main");

let cards = document.querySelectorAll(".card");



let game1=document.querySelector(".no1");
game1.addEventListener("click", () => {
    window.location.href = "index1.html";
});



let game2 =document.querySelector(".no2");
game2.addEventListener("click", () => {
    window.location.href = "index2.html";
});




input.addEventListener("input",()=>{
    let searchText = input.value.toLowerCase().trim();
    cards.forEach((card) => {
        let title = card.querySelector(".heading").textContent.toLowerCase();
         if (title.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });


});






