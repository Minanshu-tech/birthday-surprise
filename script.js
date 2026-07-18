/*======================================================
HAPPY BIRTHDAY NISHTHA ❤️
SCRIPT.JS
PART 1
======================================================*/

/*==============================
ELEMENTS
==============================*/

const bootScreen = document.getElementById("bootScreen");
const loadingFill = document.getElementById("loadingFill");
const loadingPercent = document.getElementById("loadingPercent");
const bootStatus = document.getElementById("bootStatus");

const landing = document.getElementById("landing");

const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const name = document.getElementById("name");

const beginBtn = document.getElementById("beginBtn");

/*==============================
SCENES
==============================*/

const giftScene = document.getElementById("giftScene");
const birthdayScene = document.getElementById("birthdayScene");
const storyScene = document.getElementById("storyScene");
const galleryScene = document.getElementById("galleryScene");
const letterScene = document.getElementById("letterScene");
const endingScene = document.getElementById("endingScene");

/*==============================
AUDIO
==============================*/

const introMusic = document.getElementById("introMusic");
const heartbeatSound = document.getElementById("heartbeatSound");
const fireworksSound = document.getElementById("fireworksSound");
const birthdayMusic = document.getElementById("birthdayMusic");
const storyMusic = document.getElementById("storyMusic");
const galleryMusic = document.getElementById("galleryMusic");
const letterMusic = document.getElementById("letterMusic");

/*==============================
BOOT LOADER
==============================*/

const bootMessages = [

"Initializing Birthday Surprise...",

"Loading Beautiful Memories...",

"Preparing Something Magical...",

"Adding Love & Happiness...",

"Almost Ready..."

];

let progress = 0;

const loader = setInterval(() => {

progress++;

loadingFill.style.width = progress + "%";

loadingPercent.innerHTML = progress + "%";

if(progress==20) bootStatus.innerHTML=bootMessages[1];
if(progress==40) bootStatus.innerHTML=bootMessages[2];
if(progress==60) bootStatus.innerHTML=bootMessages[3];
if(progress==80) bootStatus.innerHTML=bootMessages[4];

if(progress>=100){

clearInterval(loader);

bootStatus.innerHTML="Welcome Nishtha ❤️";

setTimeout(showLanding,1000);

}

},35);

/*==============================
SHOW LANDING
==============================*/

function showLanding(){

bootScreen.style.opacity="0";

setTimeout(()=>{

bootScreen.style.display="none";

landing.classList.remove("hidden");

landing.classList.add("fadeIn");

playMusic(introMusic,.35);

landingSequence();

},1200);

}

/*==============================
MUSIC
==============================*/

function stopAllMusic(){

[
introMusic,
heartbeatSound,
fireworksSound,
birthdayMusic,
storyMusic,
galleryMusic,
letterMusic

].forEach(audio=>{

audio.pause();

audio.currentTime=0;

});

}

function playMusic(audio,volume=.5){

stopAllMusic();

audio.volume=volume;

audio.play().catch(()=>{});

}

/*==============================
TYPEWRITER
==============================*/

function typeWriter(element,text,speed,callback){

element.innerHTML="";

let i=0;

const timer=setInterval(()=>{

element.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

if(callback) callback();

}

},speed);

}

/*==============================
LANDING SEQUENCE
==============================*/

function landingSequence(){

typeWriter(

line1,

"Every beautiful story begins with a single memory...",

40,

()=>{

setTimeout(()=>{

line1.style.opacity="0";

setTimeout(()=>{

typeWriter(

line2,

"Some people quietly become family ❤️",

40,

()=>{

setTimeout(()=>{

line2.style.opacity="0";

setTimeout(showName,1200);

},1800);

}

);

},700);

},1700);

}

);

}

/*==============================
SHOW NAME
==============================*/

function showName(){

const text="✨ HAPPY BIRTHDAY NISHTHA ❤️";

name.style.opacity="1";

let i=0;

const timer=setInterval(()=>{

name.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

showButton();

}

},90);

}

/*==============================
BUTTON
==============================*/

function showButton(){

beginBtn.style.visibility="visible";

beginBtn.style.opacity="1";

beginBtn.style.transform="scale(1)";

}

/*======================================================
SCRIPT.JS
PART 2
HEARTBEAT + GIFT + BIRTHDAY
======================================================*/

/*==============================
ELEMENTS
==============================*/

const heartbeatIcon = document.getElementById("heartbeatIcon");
const giftContainer = document.getElementById("giftContainer");
const giftBox = document.getElementById("giftBox");

const birthdayTitle = document.getElementById("birthdayTitle");
const birthdayName = document.getElementById("birthdayName");
const birthdaySubText = document.getElementById("birthdaySubText");

/*==============================
BEGIN JOURNEY
==============================*/

beginBtn.addEventListener("click",startJourney);

function startJourney(){

beginBtn.disabled=true;

landing.style.opacity="0";

setTimeout(()=>{

landing.classList.add("hidden");

showHeartbeat();

},1200);

}

/*==============================
HEARTBEAT
==============================*/

function showHeartbeat(){

giftScene.classList.remove("hidden");

giftScene.style.display="flex";

heartbeatIcon.style.display="block";

heartbeatIcon.style.opacity="1";

playMusic(heartbeatSound,.9);

setTimeout(()=>{

heartbeatIcon.style.display="none";

showGift();

},5000);

}

/*==============================
SHOW GIFT
==============================*/

function showGift(){

giftContainer.style.display="flex";

giftContainer.style.opacity="0";

giftContainer.style.transform="translateY(80px) scale(.5)";

setTimeout(()=>{

giftContainer.style.transition="1s";

giftContainer.style.opacity="1";

giftContainer.style.transform="translateY(0) scale(1)";

},100);

}

/*==============================
GIFT HOVER
==============================*/

giftBox.addEventListener("mouseenter",()=>{

giftBox.style.transform="translateY(-10px) scale(1.05)";

});

giftBox.addEventListener("mouseleave",()=>{

giftBox.style.transform="translateY(0) scale(1)";

});

/*==============================
OPEN GIFT
==============================*/

giftBox.addEventListener("click",openGift);

function openGift(){

giftBox.style.pointerEvents="none";

giftScene.style.opacity="0";

setTimeout(()=>{

giftScene.classList.add("hidden");

giftScene.style.display="none";

showBirthdayScene();

},1500);

}

/*==============================
BIRTHDAY SCENE
==============================*/

function showBirthdayScene(){

birthdayScene.classList.remove("hidden");

birthdayScene.style.display="flex";

playMusic(birthdayMusic,.55);

/* Firework sound once */

fireworksSound.currentTime=0;

fireworksSound.volume=.8;

fireworksSound.play().catch(()=>{});

birthdayTitle.classList.add("showText");

setTimeout(()=>{

birthdayName.classList.add("showText");

},900);

setTimeout(()=>{

birthdaySubText.classList.add("showText");

},1800);

/* Move to Story */

setTimeout(()=>{

showStoryScene();

},12000);

}

/*==============================
SHOW STORY
==============================*/

function showStoryScene(){

birthdayScene.style.opacity="0";

setTimeout(()=>{

birthdayScene.classList.add("hidden");

birthdayScene.style.display="none";

storyScene.classList.remove("hidden");

storyScene.style.display="flex";

playMusic(storyMusic,.45);

typeStory();

},1500);

}

/*======================================================
SCRIPT.JS
PART 3
FIREWORKS + STORY
======================================================*/

/*==============================
STORY ELEMENTS
==============================*/

const storyText = document.getElementById("storyText");
const storyNextBtn = document.getElementById("storyNextBtn");

/*==============================
FIREWORKS
==============================*/

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let fireworks = [];

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

class Firework{

    constructor(){

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height * 0.5;

        this.particles = [];

        for(let i=0;i<80;i++){

            this.particles.push({

                x:this.x,
                y:this.y,

                dx:(Math.random()-0.5)*8,
                dy:(Math.random()-0.5)*8,

                life:100,

                color:`hsl(${Math.random()*360},100%,60%)`

            });

        }

    }

}

function animateFireworks(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    fireworks.forEach((fw,index)=>{

        fw.particles.forEach(p=>{

            p.x+=p.dx;
            p.y+=p.dy;

            p.dy+=0.03;

            p.life--;

            ctx.beginPath();

            ctx.arc(p.x,p.y,2,0,Math.PI*2);

            ctx.fillStyle=p.color;

            ctx.fill();

        });

        fw.particles=fw.particles.filter(p=>p.life>0);

        if(fw.particles.length===0){

            fireworks.splice(index,1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

setInterval(()=>{

    if(!birthdayScene.classList.contains("hidden")){

        fireworks.push(new Firework());

    }

},700);

/*==============================
TYPE STORY
==============================*/

function typeStory(){

const message=`

Every beautiful story begins unexpectedly...

Who knew a CA girl would become
such an important part of my life.

You are not just a friend...

You are family.

Your smile brightens every room.

Your kindness makes people comfortable.

Your craziness makes every conversation memorable.

Thank you for being YOU.

❤️ Happy Birthday ❤️

`;

storyText.innerHTML="";

let i=0;

const timer=setInterval(()=>{

storyText.innerHTML+=message.charAt(i);

i++;

if(i>=message.length){

clearInterval(timer);

storyNextBtn.style.display="block";
storyNextBtn.style.opacity="1";
storyNextBtn.style.visibility="visible";
storyNextBtn.scrollIntoView({
    behavior:"smooth",
    block:"center"
});

}

},38);

}

/*==============================
NEXT
==============================*/

storyNextBtn.addEventListener("click",()=>{

storyScene.style.opacity="0";

setTimeout(()=>{

storyScene.classList.add("hidden");

storyScene.style.display="none";

showGallery();

},1200);

});

/*======================================================
SCRIPT.JS
PART 4
PHOTO GALLERY
======================================================*/

/*==============================
ELEMENTS
==============================*/

const galleryImage = document.getElementById("galleryImage");
const galleryCaption = document.getElementById("galleryCaption");

const nextPhoto = document.getElementById("nextPhoto");
const prevPhoto = document.getElementById("prevPhoto");

/*==============================
IMAGES
==============================*/

const galleryImages = [

"images/1..jpeg",
"images/2..jpeg",
"images/3..jpeg",
"images/4..jpeg",
"images/5..jpeg",
"images/6..jpeg"

];

const galleryCaptions = [

"The beginning of beautiful memories ❤️",

"One smile... countless memories ✨",

"Moments worth keeping forever 💖",

"Life became brighter because of you 🌸",

"Every picture tells our story 📸",

"Forever grateful for you ❤️"

];

let currentImage = 0;

let galleryTimer;

/*==============================
SHOW GALLERY
==============================*/

function showGallery(){

    playMusic(galleryMusic,0.45);

    galleryScene.classList.remove("hidden");
    galleryScene.style.display="flex";
    galleryScene.style.opacity="1";

    currentImage = 0;

    updateGallery();

    clearInterval(galleryTimer);

    galleryTimer = setInterval(nextImage,5000);

}
    
    
/*==============================
UPDATE IMAGE
==============================*/

function updateGallery(){

    galleryImage.style.opacity="0";

    setTimeout(()=>{

        galleryImage.src=galleryImages[currentImage];

        galleryCaption.innerHTML=galleryCaptions[currentImage];

        galleryImage.style.opacity="1";

    },300);

}

/*==============================
NEXT
==============================*/

function nextImage(){

    if(currentImage < galleryImages.length-1){

        currentImage++;

        updateGallery();

    }
    else{

        clearInterval(galleryTimer);

        galleryScene.style.opacity="0";

        setTimeout(()=>{

            galleryScene.classList.add("hidden");
            galleryScene.style.display="none";

            showLetterScene();

        },1200);

    }

}


/*==============================
PREVIOUS
==============================*/

function previousImage(){

    currentImage--;

    if(currentImage<0){

        currentImage=galleryImages.length-1;

    }

    updateGallery();

}

/*==============================
BUTTON EVENTS
==============================*/

nextPhoto.addEventListener("click",()=>{

    clearInterval(galleryTimer);

    nextImage();

});

prevPhoto.addEventListener("click",()=>{

    clearInterval(galleryTimer);

    previousImage();

});



/*======================================================
SCRIPT.JS
PART 5
LETTER
======================================================*/

/*==============================
ELEMENTS
==============================*/

const letterContent = document.getElementById("letterContent");
const letterNextBtn = document.getElementById("letterNextBtn");

/*==============================
LETTER
==============================*/

function showLetterScene(){

    playMusic(letterMusic,0.45);

    letterScene.classList.remove("hidden");
    letterScene.style.display="flex";

    typeLetter();

}

/*==============================
TYPE LETTER
==============================*/

function typeLetter(){

const message = `Dear Nishtha ❤️,

Today is not just your birthday...

It is a celebration of the wonderful person you are.

Thank you for every laugh,
every conversation,
every memory,
and every moment that made life brighter.

Some people come into our lives for a season...

But a few become unforgettable forever.

I sincerely pray that every dream you have,
every goal you chase,
and every happiness you deserve
finds its way to you.

May your smile never fade,
your heart always stay pure,
and your life always be filled with love,
success and endless blessings.

Stay happy.
Stay blessed.
Stay Chulbuli. ❤️

Happy Birthday once again.

With lots of love,
Minanshu ❤️`;

letterContent.innerHTML="";

let i = 0;

const timer = setInterval(()=>{

    letterContent.innerHTML += message.charAt(i);

    i++;

    if(i >= message.length){

        clearInterval(timer);

        letterNextBtn.style.display="block";

    }

},35);

}

/*==============================
NEXT BUTTON
==============================*/

letterNextBtn.addEventListener("click",()=>{

    letterScene.style.opacity="0";

    setTimeout(()=>{

        letterScene.classList.add("hidden");

        letterScene.style.display="none";

        showEnding();

    },1200);

});

/*======================================================
SCRIPT.JS
PART 6
GRAND FINALE
======================================================*/

/*==============================
SHOW ENDING
==============================*/

function showEnding(){

    endingScene.classList.remove("hidden");
    endingScene.style.display="flex";
    endingScene.style.opacity="1";

    createFloatingHearts();

    createSparkles();

}

/*==============================
FLOATING HEARTS
==============================*/

function createFloatingHearts(){

    const container = document.getElementById("floatingHearts");

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="floatingHeart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"vw";

        heart.style.bottom="-50px";

        heart.style.fontSize=(20+Math.random()*30)+"px";

        heart.style.animationDuration=(5+Math.random()*4)+"s";

        container.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },9000);

    },400);

}

/*==============================
SPARKLES
==============================*/

function createSparkles(){

    const sparkles=document.getElementById("sparkles");

    setInterval(()=>{

        const star=document.createElement("div");

        star.style.position="absolute";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        star.style.width="4px";

        star.style.height="4px";

        star.style.borderRadius="50%";

        star.style.background="#ffffff";

        star.style.boxShadow="0 0 15px #fff";

        star.style.opacity="1";

        sparkles.appendChild(star);

        star.animate([

            {opacity:0,transform:"scale(.5)"},

            {opacity:1,transform:"scale(1.5)"},

            {opacity:0,transform:"scale(.5)"}

        ],{

            duration:1800

        });

        setTimeout(()=>{

            star.remove();

        },1800);

    },120);

}

/*==============================
PHOTO PRELOAD
==============================*/

const preloadImages=[

"images/1..jpeg",
"images/2..jpeg",
"images/3..jpeg",
"images/4..jpeg",
"images/5..jpeg",
"images/6..jpeg"

];

preloadImages.forEach(src=>{

    const img=new Image();

    img.src=src;

});

/*==============================
PREVENT RIGHT CLICK
(Optional)
==============================*/

document.addEventListener("contextmenu",e=>{

    e.preventDefault();

});

/*==============================
END
==============================*/

console.log("❤️ Happy Birthday Nishtha Website Loaded Successfully ❤️");