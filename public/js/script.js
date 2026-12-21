(() => {
  "use strict";

  // -----------------------------
  // Bootstrap Form Validation
  // -----------------------------
  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false
    );
  });

})();


// -----------------------------
// Airbnb Style Calendar
// -----------------------------
document.addEventListener("DOMContentLoaded", function () {

  const dateInput = document.querySelector("input[name='checkin']");

  if (dateInput) {
    flatpickr(dateInput, {
      mode: "range",
      minDate: "today",
      dateFormat: "d M Y",
      showMonths: 2
    });
  }

});


// -----------------------------
// Airbnb Guest Selector
// -----------------------------

let adults = 0, children = 0, pets = 0;

function updateGuest(type,value){

if(type==="adult"){
adults=Math.max(0,adults+value);
document.getElementById("adultCount").innerText=adults;
}

if(type==="child"){
children=Math.max(0,children+value);
document.getElementById("childCount").innerText=children;
}

if(type==="pet"){
pets=Math.max(0,pets+value);
document.getElementById("petCount").innerText=pets;
}

document.getElementById("guestInput").value =
adults+" Adults, "+children+" Children, "+pets+" Pets";

}


document.addEventListener("DOMContentLoaded", function(){

let guestInput=document.getElementById("guestInput");
let dropdown=document.getElementById("guestDropdown");

if(guestInput){

guestInput.addEventListener("click",(e)=>{
e.stopPropagation();
dropdown.classList.toggle("show");
});

}

if(dropdown){
dropdown.addEventListener("click",(e)=>{
e.stopPropagation();
});
}

document.addEventListener("click",()=>{
if(dropdown){
dropdown.classList.remove("show");
}
});

});

