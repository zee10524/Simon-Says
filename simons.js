let gameSeq=[];
let userSeq=[];

let Highest_Score=0;
let backgroundAudio=null;



// yha do array banayi hai ek game ka sequence track krne ke liye 
// aur user seq user ka input store krne ke liye

 let started= false;
 // started false rkha hai ...cause game abhi start nhi hua hai

 let level=0;
 // level zero de rkhi hai

 let btns=["yellow","red","purple","green"];
 // chaaar button banayi hai html ke liye jisko user press krega


 let h2= document.querySelector("h2");

 let h3=document.querySelector("h3");
 // yha se html ke h2 ko access kr liya hai

 

 // event listner for key press 
 document.addEventListener("keypress", function(){

    if(started==false){

        if (!backgroundAudio) {
            backgroundAudio = document.createElement("audio");
            backgroundAudio.src = "red_light_green_light.mp3";
            backgroundAudio.autoplay = true;
            backgroundAudio.loop = true;
            backgroundAudio.volume = 0.2;
            document.body.appendChild(backgroundAudio);
          }

        console.log("game is started")
        started=true;
        levelUp();
       
    }

   

  
 });

  
    // game flash ...yaani game mein jo next button dabana hai woh flash hogi
    // function gameFlash(btn){

    //     btn.classList.add("flash");
    //     setTimeout(function(){

    //         btn.classList.remove("flash");

    //     },250);

    // }

    const gameFlash = (btn)=> {
        btn.classList.add("flash");
        setTimeout(function(){

            btn.classList.remove("flash");

        },250);
    }


    // user ne jo button dabaya woh flash hogi
    function userFlash(btn){

        btn.classList.add("userflash");
        setTimeout(function(){

            btn.classList.remove("userflash");

        },500); 

    }


    // agar user ne galat button dabayi toh red colour ki flash hogi
    function wrongpress(btn){

            btn.classList.add("wrongflash");
            setTimeout(function(){
                    btn.classList.remove("wrongflash");

            }, 1000);

    }



    // game level up krne ke liye
    function levelUp(){

    userSeq=[];
    level++;
    h2.innerText= `Level ${level}`;

    //random btn choose
    let randomIdx= Math.floor(Math.random()*3);
    let randcolor =btns[randomIdx];
    let randbtn = document.querySelector(`.${randcolor}`);
    
    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameFlash(randbtn);

 }


 // button press user dawavra krta hai ki usk bkl ne phir se sahi sequence mein dabaya haina
 function checkAns(idx,btn){

    //console.log("current level:" , lev el);
    //let idx=level-1;

    if (userSeq[idx]===gameSeq[idx]){

        // last index check krta hai ! agar sara sahi dabaya user toh level up krdega
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }

    // agar user kuch galat krdiya toh game khatam
    else{

        var audio = new Audio('Red light (online-audio-converter.com).mp3');
        audio.play();
        h2.innerHTML=`Game Over! Your score was <b>${level-1}</b><br>Press any key to start.` 

        if(level>Highest_Score){
            Highest_Score=level;
            h3.innerHTML=`Highest Score : ${Highest_Score-1}`;
        }
    
        wrongpress(btn);
        stopAudio();
        
        reset();
        
    }

 }


 //track krta hai konsi button dabayi gyi bkl se phir store krke check ans call krdeta
 function btnPress(){
        console.log(this);
        let btn =this;
        userFlash(btn);

        userColor= btn.getAttribute("id");
        userSeq.push(userColor);
        checkAns(userSeq.length-1,btn);     

 }

 
 let allBtns=document.querySelectorAll(".btn");

 // ye query hai//

 for(btn of allBtns){

        btn.addEventListener("click", btnPress )
       
 }


// game restart krdeta hai
function reset(){ 

  
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;

}


function stopAudio() {
    if (backgroundAudio) {
      backgroundAudio.pause(); // Pause the audio
      backgroundAudio.currentTime = 0; // Optional: Reset the playback position
      backgroundAudio=null;
    }
  }