const photos = Object.entries({
    "Wielki Mur Chiński":   "wielki_mur_chinski.jpg",
    "Petra":                "petra.jpg",
    "Chrystus Odkupiciel":  "chrystus_odkupiciel.jpg",
    "Machu Picchu":         "machu_picchu.jpg",
    "Chichén Itzá":         "chichen_itza.jpg",
    "Koloseum":             "koloseum.jpg",
    "Tadź Mahal":           "taj_mahal.jpg"
});

const main_photo = document.querySelector("#main-photo");
let currentphotoid = 1;

function update() {
    currentphotoid = (photos.length + currentphotoid) % photos.length;
    const [name, src] = photos[currentphotoid];

    main_photo.alt = name;
    main_photo.src = "assets/" + src;
    main_photo.parentElement.href = src;
}

[...document.getElementsByClassName("image-sw")].forEach(i => {
    i.addEventListener("click", () => {
        currentphotoid = [...photos.values()].findIndex( ([name, src]) => i.src.includes(src) );
        update();
    });
});

document.querySelector("#next").addEventListener("click", ()=>{
    currentphotoid++;
    update();
});

document.querySelector("#prev").addEventListener("click", ()=>{
    currentphotoid--;
    update();
});