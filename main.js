let elsoElem=document.getElementById("elso")
console.log(elsoElem)
elsoElem.innerHTML="átírtam az elsőt"

let szovegElem=document.getElementsByClassName("szoveg")
console.log(szovegElem)
szovegElem[1].innerHTML="Másidik szöveg"
szovegElem[1].classList.add("valami")

szovegElem[1].addEventListener("click",vmi)

function vmi(){
    szovegElem[1].classList.add("valami")
    szovegElem[1].style.textDecoration="underline"
}

let pElem=document.querySelector(".masik p")
console.log(pElem)
pElem.innerHTML="Átírt p tag"

let pElemEk=document.querySelectorAll(".masik p")
console.log(pElemEk)
pElemEk[2].innerHTML="utolsó"