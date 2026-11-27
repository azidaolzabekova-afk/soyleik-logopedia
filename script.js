
const games = [
    {
        picture: "🐱",
        question: "Бұл қандай жануар?",
        answers: ["Мысық", "Ит", "Қоян"],
        correct: "Мысық"
    },
    {
        picture: "🍎",
        question: "Бұл қандай жеміс?",
        answers: ["Алмұрт", "Алма", "Банан"],
        correct: "Алма"
    },
    {
        picture: "🔴",
        question: "Бұл қандай түс?",
        answers: ["Көк", "Жасыл", "Қызыл"],
        correct: "Қызыл"
    },
    {
        picture: "🚗",
        question: "Бұл не?",
        answers: ["Доп", "Көлік", "Үй"],
        correct: "Көлік"
    },
    {
        picture: "🐰",
        question: "Бұл қандай жануар?",
        answers: ["Аю", "Қоян", "Мысық"],
        correct: "Қоян"
    }
];

let currentGame = 0;
let stars = 0;
let answered = false;

function showGame() {
    const game = games[currentGame];

    document.getElementById("gamePicture").textContent = game.picture;
    document.getElementById("gameQuestion").textContent = game.question;
    document.getElementById("gameResult").textContent = "Жауабыңды таңда! 💗";

    const answersBox = document.getElementById("answers");
    answersBox.innerHTML = "";

    answered = false;

    game.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.onclick = () => checkAnswer(answer);

        answersBox.appendChild(button);
    });

    document.getElementById("gameScore").textContent =
        "⭐ Жұлдызшалар: " + stars;
}

function checkAnswer(answer) {
    if (answered) return;

    const result = document.getElementById("gameResult");

    if (answer === games[currentGame].correct) {
        result.textContent = "Жарайсың! Дұрыс жауап! 🎉⭐";
        result.style.color = "green";
        stars++;
        answered = true;
    } else {
        result.textContent = "Тағы бір рет ойланып көр! 💗";
        result.style.color = "#d65f9f";
    }

    document.getElementById("gameScore").textContent =
        "⭐ Жұлдызшалар: " + stars;
}

function nextGame() {
    if (!answered) {
        document.getElementById("gameResult").textContent =
            "Алдымен дұрыс жауапты тап! 💗";
        return;
    }

    currentGame++;

    if (currentGame >= games.length) {
        document.getElementById("gamePicture").textContent = "🏆";
        document.getElementById("gameQuestion").textContent =
            "Құттықтаймыз! Барлық тапсырманы аяқтадың!";
        document.getElementById("answers").innerHTML = "";
        document.getElementById("gameResult").textContent =
            "Сен " + stars + " жұлдызша жинадың! 🌟";
        return;
    }

    showGame();
}

showGame();


// 2. Чат-бот
function toggleChat() {
    const chat = document.getElementById("chatWindow");

    if (chat.style.display === "block") {
        chat.style.display = "none";
    } else {
        chat.style.display s= "block";
    }
}

function botReply(type) {
    const content = document.getElementById("chatContent");

    const answers = {
        "Қызметтер": "Бізде дыбыстарды түзету, сөздік қорды дамыту және логопедиялық ойындар бар. 🌸",
        "Бағалар": "Жеке сабақ – 5000 теңге. Алғашқы танысу сабағы – тегін. 💗",
        "Жазылу": "Сайттағы «Сабаққа жазылу» бөліміне өтіп, өтінім қалдырыңыз. 📝",
        "Байланыс": "Біз Астана қаласында орналасқанбыз. Телефон: +7 700 000 00 00. 📞"
    };

    const message = document.createElement("p");
    message.className = "bot-message";
    message.textContent = answers[type];

    content.appendChild(message);
}

// 3. Сабаққа жазылу формасы
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("parentName").value;

    document.getElementById("formMessage").textContent =
        "Рақмет, " + name + "! 💗 Өтініміңіз қабылданды!";

    this.reset();
});
