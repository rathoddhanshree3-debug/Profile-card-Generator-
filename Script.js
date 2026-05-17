// LIVE PREVIEW

const nameInput =
document.getElementById("nameInput");

const professionInput =
document.getElementById("professionInput");

const bioInput =
document.getElementById("bioInput");

const imageInput =
document.getElementById("imageInput");

nameInput.addEventListener("input", () => {
    document.getElementById("previewName")
    .innerText = nameInput.value;
});

professionInput.addEventListener("input", () => {
    document.getElementById("previewProfession")
    .innerText = professionInput.value;
});

bioInput.addEventListener("input", () => {
    document.getElementById("previewBio")
    .innerText = bioInput.value;
});

imageInput.addEventListener("input", () => {
    document.getElementById("previewImage")
    .src = imageInput.value;
});

// COUNTER

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const c =
        +counter.innerText;

        const increment = target / 100;

        if(c < target){

            counter.innerText =
            ${Math.ceil(c + increment)};

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;

        }

    };

    updateCounter();

});

// DARK MODE

const toggle =
document.getElementById("themeToggle");

toggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

});