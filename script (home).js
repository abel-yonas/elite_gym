function joinNow() {
    alert ("welcome to power gym!");
}

document.addEventListener("DOMContentLoaded",function() {
    let buttons =
    document.querySelectorAll("button");

    buttons.forEach(function (btn) {
        btn.addEventListener("click", joinNow);
    });
});