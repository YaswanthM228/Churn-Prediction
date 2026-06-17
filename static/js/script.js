// =============================
// Counter Animation
// =============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText = Math.ceil(current + increment);

            setTimeout(updateCounter,20);

        }
        else{

            if(target === 10000){

                counter.innerText = "10K+";

            }
            else if(target === 24){

                counter.innerText = "24/7";

            }
            else{

                counter.innerText = target + "%";

            }

        }

    };

    updateCounter();

});



// =============================
// Loader Animation
// =============================

const form = document.querySelector("#predictForm");

if(form){

    form.addEventListener("submit",function(){

        document.querySelector(".loader").style.display = "flex";

    });

}



// =============================
// Fade Animation
// =============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});


const hiddenElements = document.querySelectorAll(".hidden");

hiddenElements.forEach(el => observer.observe(el));




// =============================
// Button Ripple Effect
// =============================

const buttons = document.querySelectorAll(
".main-btn,.predict-btn,.predict-again,.home-btn"
);

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transition=".5s";

    });

});




// =============================
// Mouse Glow Effect
// =============================

const glow = document.createElement("div");

glow.className = "cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});




// =============================
// Smooth Scroll
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});