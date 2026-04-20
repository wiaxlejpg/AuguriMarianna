const items = document.querySelectorAll(".item");
const item2 = document.getElementById("item2");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popup-text");
const closeBtn = document.getElementById("close");


// click item → open popup
items.forEach(item => {
  item.addEventListener("click", () => {
    popupText.textContent = item.dataset.text;
    popup.classList.remove("hidden");
    console.log("click triggered");
  });
});

// close popup
closeBtn.addEventListener("click", () => {
  popup.classList.add("hidden");
});

item2.addEventListener("click", () => {
  popupText.innerHTML = `<img src="assets/item4.jpg" style="width:100%;">`;
  popup.classList.remove("hidden");
});