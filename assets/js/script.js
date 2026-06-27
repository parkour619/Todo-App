let form = document.querySelector("form");

const fname = document.querySelector("#firstName");
const errorMsg = document.getElementById("fname-error");



fname.addEventListener('keyup', function () {
    console.log(fname.value);
    if (fname.value.length <= 2) {
        errorMsg.style.display = "initial";
    }
    else {
        errorMsg.style.display = "none";
    }
});

form.addEventListener("submit", function (evt) {
    evt.preventDefault();

})