const QUESTIONS =10;
let lyrics = [];
let index = 0;
let score = 0;

const easy = [
  { blank: "Love Story - 'Romeo, take me somewhere we can _'", answer: "be alone" },
  { blank: "From the Start - 'But I've loved you from the _'", answer: "start" },
  { blank: "Buwan - 'Sa ilalim ng puting _'", answer: "ilaw" },
  { blank: "Iris - 'And I'd give up forever to _ you'", answer: "touch" },
  { blank: "Tensionado - 'At kung 'di malinaw, puwedeng bang wag kang _? '", answer: "sumigaw" },
  { blank: "Tala - 'Ang ningning nang 'yong mga mata'y nakita ko sa mga _'", answer: "tala" },
  { blank: "Waltz of Four Left Feet - 'Sapat na sa'kin ang ganito, ang _ ka sa malayo'", answer: "pagmasdan" },
  { blank: "Man Who Can't Be Moved - 'Going back to the corner, where I first _ you'", answer: "saw" },
  { blank: "Chinito - 'Mapapansin mo ba, kaya ang _ ko?'", answer: "tulad" },
  { blank: "Maybe This Time - 'Two old friends, meet again wearing _ faces'", answer: "older" },
];

const medium = [
  { blank: "Japanese Denim - 'I'm not wearing _'", answer: "japanese denim" },
  { blank: "Panalangin - 'Panalangin ko sa habang _'", answer: "buhay" },
  { blank: "You'll Be In My Heart - 'For one's so small you seem so _'", answer: "strong" },
  { blank: "Pusong Ligaw - 'Ikaw ang _, na nais kung makamtan'", answer: "pangarap" },
  { blank: "Same Ground - 'Why am I the only one standing, _ on the same ground'", answer: "stranded" },
  { blank: "Kalapastangan - 'Mamamatay akong nakangiti, kapag ikaw ang nasa aking _'", answer: "tabi" },
  { blank: "Burn Out - 'Dahil katulad mo, ako rin ay _'", answer: "nagbago" },
  { blank: "Piano Man - 'But it's sad and it's sweet and i knew it _'", answer: "complete" },
  { blank: "Love - 'I used to think that I was fine enough, and I used to think that I wasn't _ enough'", answer: "wild" },
  { blank: "I Thought I Saw Your Face Today - 'I though I saw your face today, but I just turned my _ away'", answer: "head" },
];

const hard = [
  { blank: "Bed Chem - 'You and I got that bed _'", answer: "chemistry" },
  { blank: "Yellow - 'Look at the stars, look how they shine for _'", answer: "you" },
  { blank: "Kiss Me - 'Kiss me out of the _'", answer: "bearded barley" },
  { blank: "Sagip - 'Handa akong manatili hanggang sa'yong _'", answer: "pagkalma" },
  { blank: "I Wanna Be Yours - 'I wanna be your _, breathin' your dust'", answer: "vacuum cleaner" },
  { blank: "Ako Nalang - 'Nandito lang ako, how I wish you let me _'", answer: "know" },
  { blank: "Padaba Taka - 'Kamusta ang byahe? _ kadaw?'", answer: "napagal" },
  { blank: "The One That Got Away - 'Used to steal your parent's _, and climb to the roof'", answer: "liquor" },
  { blank: "Who Knows - 'I'll probably be a _ of your time, but who knows'", answer: "waste" },
  { blank: "Count on Me - 'If you ever find your self stuck in the middle of the _'", answer: "sea" },
];

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function startGame(level) {
  score = 0;
  index = 0;

  if (level === "easy") lyrics = [...easy];
  if (level === "medium") lyrics = [...medium];
  if (level === "hard") lyrics = [...hard];

  shuffle(lyrics);

  document.getElementById("menu").style.display = "none";
  document.getElementById("game").style.display = "block";
  document.getElementById("result").innerHTML = "";

  showLyric();
}

function showLyric() {
  if (index >= QUESTIONS) {
    endGame();
    return;
  }

  document.getElementById("lyric").textContent = lyrics[index].blank;
  document.getElementById("answer").value = "";
  document.getElementById("message").textContent = "";
}

function submitAnswer() {
  let user = document.getElementById("answer").value.toLowerCase().trim();
  let correct = lyrics[index].answer.toLowerCase();

  if (user === correct) {
    score++;
    document.getElementById("message").textContent = "Correct!";
  } else {
    document.getElementById("message").textContent = "Wrong! Answer: " + lyrics[index].answer;
  }

  index++;
  setTimeout(showLyric, 1200);
}

function endGame() {
  document.getElementById("game").style.display = "none";
  document.getElementById("menu").style.display = "block";

  document.getElementById("result").innerHTML =
    "<h2>Game Over</h2>" +
    "<p>Score: " + score + " / " + QUESTIONS + "</p>" +
    "<p>Choose another category to play again!</p>";
}