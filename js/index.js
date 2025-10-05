AOS.init({
    duration: 1000,
    once: true
});

const navbar = document.getElementById("navbar")
window.addEventListener("scroll" , () =>{
    if(window.scrollY > 80){
        navbar.classList.add("afterCroll");
    }else{
        navbar.classList.remove("afterCroll");
    }
});

const backToTop = document.getElementById("btn-hidden")
window.addEventListener("scroll", () =>{
    if(window.scrollY > 200){
        backToTop.classList.add("after");
    }else{
        backToTop.classList.remove("after");
    }
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})


function sayWelcome(){
    let fName = document.getElementById("user-name").value

    Swal.fire({
        title: `message Send Successfully🎉`,
        text: `${fName.toUpperCase()}`,
        icon: "success",
        confirmButtonText: "OK"
    }).then( () =>{
        clear()
    });

}
function clear(){
    document.getElementById("user-name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("Message").value = "";
}