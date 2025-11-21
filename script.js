const hiddenTags = document.getElementsByClassName("hidden-image")
const serviceImg = document.getElementById("service-image")
const varrow = document.getElementById('varrow')
const moreBtn = document.getElementById('more-image')

const fullGrid = {
    gridTemplateRows: '300px 300px 300px'
}
const lessGrid = {
    gridTemplateRows: '300px'
}

let l = 1

function expand () {
    if (l%2 ==1){
        moreBtn.innerHTML = "Show Less <img src=/assets/v-arrow-up.svg>";
        Object.assign(serviceImg.style, fullGrid);
        for (let i = 0; i < hiddenTags.length; i++){
            hiddenTags[i].style.display = 'block';
        }
        document.getElementById('last-image').scrollIntoView();
        l += 1;
    }
    else if (l%2==0){
        moreBtn.innerHTML = "Show More <img src=/assets/v-arrow.svg>";
        Object.assign(serviceImg.style, lessGrid);
        for (let i = 0; i < hiddenTags.length; i++){
            hiddenTags[i].style.display = 'none';
        }
        document.getElementById('selengkapnya').scrollIntoView();
        l += 1;
    }
};

const sidebar = document.querySelector('.sidebar')
const menu = document.getElementById('menu')

function showSideBar () {
    sidebar.style.display = 'flex';
    menu.style.display = 'none';
};
function hideSideBar () {
    sidebar.style.display = 'none';
    menu.style.display = 'block';

};

const mode = document.getElementById('mode')
const close = document.getElementById('close-side')
const icons = document.getElementsByClassName("icons")
const backgrounds = document.getElementsByClassName("backgrounds")
const omahfe = document.getElementsByClassName("omahfe")
let dark = true

function changeMode () {
    if(dark === true){
        mode.src = "/assets/light-mode.svg";
        document.body.classList.add('lightmode');
        menu.src = "/assets/light-menu.svg";
        close.src = "/assets/light-close.svg"
        for (let i = 0; i < icons.length; i++){
            icons[i].style.filter = 'brightness(0%)';
        }
        for (let i = 0; i < backgrounds.length; i++){
            backgrounds[i].style.filter = 'contrast(0%)';
            backgrounds[i].style.filter = 'brightness(1000%)';
        }
        for (let i = 0; i < omahfe.length; i++){
            omahfe[i].src = "/assets/light-omahFE.svg";
        }
        dark = false;
    } else {
        mode.src = "/assets/mode.svg";
        document.body.classList.remove('lightmode');
        menu.src = "/assets/menu.svg";
        close.src = "/assets/close.svg"
        for (let i = 0; i < icons.length; i++){
            icons[i].style.filter = 'brightness(100%)';
        }
        for (let i = 0; i < backgrounds.length; i++){
            backgrounds[i].style.filter = 'contrast(100%)';
            backgrounds[i].style.filter = 'brightness(100%)';
        }
        for (let i = 0; i < omahfe.length; i++){
            omahfe[i].src = "/assets/OmahFE.svg";
        }
        dark = true;
    }
}