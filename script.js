const keys = document.querySelectorAll(".white , .black");

const audC = new Audio("./28.mp3");
const audC2 = new Audio("./29.mp3");
const audD = new Audio("./30.mp3");
const audD2 = new Audio("./31.mp3");
const audE = new Audio("./32.mp3");
const audF = new Audio("./33.mp3");
const audF2 = new Audio("./34.mp3");
const audG = new Audio("./35.mp3");
const audG2 = new Audio("./36.mp3");
const audA = new Audio("./37.mp3");
const audA2 = new Audio("./38.mp3");
const audb = new Audio("./39.mp3");
const audC3 = new Audio("./40.mp3");
const audC4 = new Audio("./41.mp3");
const audD3 = new Audio("./42.mp3");
const audD4 = new Audio("./43.mp3");
const audE2 = new Audio("./44.mp3");



function play(key){
    if(key === 'a'){
        audC.currentTime = 0;
        audC.play();
    }
    if(key === 'w'){
        audC2.currentTime = 0;
        audC2.play();
    }
    if(key === 's'){
        audD.currentTime = 0;
        audD.play();
    }
    if(key === 'e'){
        audD2.currentTime = 0;
        audD2.play();
    }
    if(key === 'd'){
        audE.currentTime = 0;
        audE.play();
    }
    if(key === 'f'){
        audF.currentTime = 0;
        audF.play();
    }
    if(key === 't'){
        audF2.currentTime = 0;
        audF2.play();
    }
    if(key === 'g'){
        audG.currentTime = 0;
        audG.play();
    }
    if(key === 'y'){
        audG2.currentTime = 0;
        audG2.play();
    }
    if(key === 'h'){
        audA.currentTime = 0;
        audA.play();
    }
    if(key === 'u'){
        audA2.currentTime = 0;
        audA2.play();
    }
    if(key === 'j'){
        audb.currentTime = 0;
        audb.play();
    }
    if(key === 'k'){
        audC3.currentTime = 0;
        audC3.play();
    }
    if(key === 'o'){
        audC4.currentTime = 0;
        audC4.play();
    }
    if(key === 'l'){
        audD3.currentTime = 0;
        audD3.play();
    }
    if(key === 'p'){
        audD4.currentTime = 0;
        audD4.play();
    }
    if(key === ';'){
        audE2.currentTime = 0;
        audE2.play();
    }
}

window.addEventListener("keydown",(e)=>{
    play(e.key.toLowerCase());
    keys.forEach((ele)=>{
        const dataKey = ele.getAttribute("data-key").toLowerCase();
        if(e.key.toLowerCase() === dataKey){
            ele.classList.add("pressed");
            setTimeout(()=>{
                ele.classList.remove("pressed");
            },150);
        }
    })
})

keys.forEach(ele=>{
    ele.addEventListener("click",()=>{
        const dataKey = ele.getAttribute("data-key").toLowerCase();
        play(dataKey);
        ele.classList.add("pressed");
        setTimeout(()=>{
            ele.classList.remove("pressed");
        },150);
    })
})