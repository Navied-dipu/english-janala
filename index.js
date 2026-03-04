const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};
const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => displayLessons(data.data));
};

const removeActive = () => {
  const lessonbtn = document.querySelectorAll(".lesson-btn");
  lessonbtn.forEach((btn) => btn.classList.remove("btn-active"));
};
const loadWords = (id) => {
  manageSpinner(true);

  fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const lessonbtn = document.getElementById(`lesson-btn${id}`);
      lessonbtn.classList.add("btn-active");
      displayWords(data.data);
    });
};
const loadWordDetails = async (id) => {
  fetch(`https://openapi.programming-hero.com/api/word/${id}`)
    .then((res) => res.json())
    .then((data) => showWordDetails(data.data));
};
const showWordDetails = (word) => {
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `  <div class="flex justify-start items-center gap-1">
            <span class="font-bold">${word.word}</span> (<i class="fa-solid fa-microphone-lines"></i> :
            <span class="font-bangla font-bold">${word.pronunciation}</span> )
          
          </div>
          <div class="">
            <h2 class="font-bold">Meaning</h2>
            <span class="font-bangla"> ${word.meaning}</span>
          </div>
          <div class="">
           <h2 class="font-bold">Synonyms</h2>
           <div class="">${createElements(word.synonyms)}</div>
          </div>`;
  document.getElementById("word_modal").showModal();
};
const displayWords = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";
  if (words.length === 0) {
    wordContainer.innerHTML = `<div
          class="bg-sky-300 col-span-full text-center rounded-xl py-10 space-y-6 items-center"
        >
         <img class="mx-auto" src="./assets/alert-error.png" alt="">
          <p class="font-bangla text-xl font-medium">
        
            এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
          </p>
          <p class="font-bangla text-4xl font-bold">নেক্সট Lesson এ যান</p>
        </div>`;
    manageSpinner(false);
    return;
  }
  for (const word of words) {
    const wordDiv = document.createElement("div");
    wordDiv.innerHTML = `
    <div class="card bg-base-100  shadow-sm">
  <div class="card-body items-center text-center">
    <h2 class="card-title text-2xl font-bold">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
    <p class="font-bangla text-2xl font-semibold">${word.pronunciation ? word.pronunciation : "অর্থ পাওয়া যায়নি"}</p>
    <p class="font-bangla text-2xl font-medium">${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"}</p>
    <div class="flex justify-between items-center w-full text-xl"
    ><button onclick="loadWordDetails(${word.id})" class="bg-[#1A91FF10] p-1"><i class="fa-solid fa-circle-info"></i></button>
   <button  class="bg-[#1A91FF10] p-1"> <i class="fa-solid fa-volume-high"></i></button>
    </div>
  </div>
</div>
        `;
    wordContainer.appendChild(wordDiv);
  }
  manageSpinner(false);
};

const displayLessons = (lessons) => {
  const levelContainer = document.getElementById("lavel-container");
  levelContainer.innerHTML = "";

  for (const lesson of lessons) {
    const levelDiv = document.createElement("div");

    levelDiv.innerHTML = `
    <ul>
      <li>
        <button  id="lesson-btn${lesson.level_no}" onclick="loadWords(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
        <i class="fa-solid fa-book-open"></i> 
          Lesson ${lesson.level_no}
        </button>
      </li>
    </ul>
    
    `;

    levelContainer.appendChild(levelDiv);
  }
};
loadLessons();
document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords);
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue),
      );

      displayWords(filterWords);
    });
});
