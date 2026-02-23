const reviews = [
  {
    id: 1,
    name: "susan smith",
    job: "web developer",
    img: "pic-2.avif",
    text: "I'm a senior wen developer. I built a website that people use.I do this work like everyday.lorem ipsum apen gusa astaa alhu ghdskjdfeiu ",
  },
  {
    id: 2,
    name: "bill anderson",
    job: "web designer",
    img: "pic-3.avif",
    text: "I am a web designer. Disrupt glossier deep v vice frozen hell of brooklyne booth jeans shorts narwhal.ducimus dolore id, officiis et eius dolor sunt enim distinctio placeat expedita itaque ",
  },
  {
    id: 3,
    name: "Anna john",
    job: "Data analyist",
    img: "pic-4.avif",
    text: "Schrita literally fixie irony . vape inicorn glossier textbool e-bill charcoal slow carb of pabset post ironic prinston swag.  ipsum dolor sit amet, consectetur adipisicing elit. Rerum, excepturi expedita? Facere doloribus nemo obcaecati",
  },
  {
    id: 4,
    name: "sileen johnson",
    job: "The Boss",
    img: "pic-5.avif",
    text: "Edison built put a bird on it humbleburg, marfa pok pok heirloom fashion cray versa vernom edison bulb pop-up a 3 wo;f moon tote bag streat art shabby chic."
  }
];

const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const preBtn = document.querySelector(".pre-btn")
const nextBtn = document.querySelector(".next-btn")
const randomBtn = document.querySelector(".random-btn")


let currentItem = 0;
window.addEventListener("DOMContentLoaded", function () {
showPerson();
});

function showPerson() {
  const item = reviews[currentItem];
  if(!item) return;
  img.src = item.img;
 author.textContent = item.name;
  job.textContent = item.job;
 info.textContent = item.text;
};

 nextBtn.addEventListener("click", function () {
  currentItem++;
  if(currentItem > reviews.length - 1) {
     currentItem = 0;
   }
   showPerson();
});

 preBtn.addEventListener("click", function () {
  currentItem--;
  if(currentItem < 0) {
 currentItem = reviews.length - 1
   }
  showPerson()
});


randomBtn.addEventListener("click", function() {
  currentItem = Math.floor(Math.random() * reviews.length)
  showPerson();
});

