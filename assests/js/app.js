const cl = console.log;
const flower = document.getElementById("flower")


function oncolorchange(e){
    let selectflower = e.target.value

    const all = [...document.querySelectorAll('.all')]

    all.forEach(ele => ele.classList.add('d-none'))

    const flowerselect =[...document.querySelectorAll('.' + selectflower)]

    flowerselect.forEach(ele => ele.classList.remove('d-none'))

    
}









flower.addEventListener('change',oncolorchange)




