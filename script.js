
const pages = [

{
emoji: "👑",
title: "Welcome, Madam Ji!",
text: "Welcome to your little world, Chai Queen! ❤️\n\nAisi duniya jahan roses hain, novels hain, chai hai, funny moments hain aur ek sincere apology bhi.\n\nAaj ki kahani sirf aap ke liye.",
button: "Enter My Story ❤️"
},

{
emoji: "🖤",
title: "A World in Black",
text: "Black colour ki apni hi elegance hoti hai.\n\nAur Madam Ji ka black outfits ka choice bhi bilkul classy hai.\n\nSome things don't need attention. Their elegance speaks for itself.",
button: "Continue"
},

{
emoji: "🌹",
title: "A Garden of Roses",
text: "Red roses, pink roses, white roses, black roses...\n\nHar rose ka apna colour aur apni beauty hoti hai.\n\nAur Madam Ji ko toh all types of roses pasand hain!",
button: "Explore Roses"
},

{
emoji: "☕",
title: "The Chai Queen",
text: "Ek cup chai...\n\nNa snacks ki zaroorat, na kisi extra arrangement ki.\n\nMadam Ji ke liye chai hi complete happiness hai!\n\nOfficial title: THE ONE AND ONLY CHAI QUEEN 👑",
button: "Make Some Chai"
},

{
emoji: "📚",
title: "My Favourite Chapter Is You",
text: "Novels ki duniya bhi kitni beautiful hoti hai.\n\nKabhi romance, kabhi emotions, kabhi unexpected stories.\n\nAur har achi story ka ek favourite chapter hota hai.",
button: "Turn The Page"
},

{
emoji: "🌸",
title: "Spring Memories",
text: "Imagine a beautiful spring morning...\n\nFresh flowers, soft breeze, colourful gardens aur peaceful atmosphere.\n\nKabhi kabhi simple moments hi sab se beautiful hote hain.",
button: "Enjoy Spring"
},

{
emoji: "🎧",
title: "A Little Sad Song",
text: "Some days are happy, some days are emotional.\n\nKabhi sad songs sunna bhi dil ko halka kar deta hai.\n\nAnd remember, every feeling deserves respect.",
button: "Continue"
},

{
emoji: "😊",
title: "That Beautiful Smile",
text: "A cute smile can make an ordinary moment memorable.\n\nMadam Ji, apni smile ko kabhi lose mat karna.\n\nKeep smiling, because happiness looks beautiful on you!",
button: "Next Chapter"
},

{
emoji: "😂",
title: "Comedy Corner",
text: "Madam Ji ke liye ek special rule:\n\nSerious life, but unlimited funny conversations!\n\nAb ek joke suno...",
interactive: "joke",
button: "Next"
},

{
emoji: "🎈",
title: "Pop The Balloons",
text: "Har balloon ke andar ek cute compliment chhupa hua hai.\n\nPop any balloon and discover your surprise!",
interactive: "balloons",
button: "Continue"
},

{
emoji: "💌",
title: "A Thoughtful Compliment",
text: "Madam Ji, aapki personality ka funny side aur aapka apna unique style aapko special banata hai.\n\nAchi personality sirf looks se nahi, behaviour aur nature se bhi pehchani jati hai.",
button: "Next"
},

{
emoji: "🌧️",
title: "Rain, Chai & Novel",
text: "Imagine...\n\nBahar halki halki baarish ho rahi hai.\n\nWindow ke paas ek cup chai rakhi hai.\n\nHaath mein favourite romantic novel hai.\n\nAur duniya ki saari tension kuch waqt ke liye door hai.",
button: "Continue"
},

{
emoji: "📖",
title: "A Beautiful Love Story",
text: "Every beautiful story needs honesty, trust and respect.\n\nA real connection is never about forcing someone to feel something.\n\nIt is about understanding each other and respecting each other's choices.",
button: "Next Chapter"
},

{
emoji: "☕",
title: "Virtual Chai Date",
text: "Imagine a beautiful cafe...\n\nTwo cups of chai, peaceful atmosphere and unlimited funny conversations.\n\nNo fancy snacks, because Chai Queen only needs chai!",
interactive: "tea",
button: "Cheers, Chai Queen!"
},

{
emoji: "💔",
title: "One Honest Apology",
text: "Madam Ji...\n\nMain dil se sorry kehna chahta hoon.\n\nMaine aapse kaha tha ke maine aapka number delete kar diya hai, jabke asal mein aisa nahi tha.\n\nMujhe sach bolna chahiye tha. Maine aapka trust hurt kiya, aur is baat ki zimmedari meri hai.\n\nI am genuinely sorry.",
button: "Read More"
},

{
emoji: "🥺",
title: "Those Two Days",
text: "Do din tak main khud se sharminda tha.\n\nMujhe samajh nahi aa raha tha ke aapse kis tarah baat karoon.\n\nJab aapka message aaya, tab bhi main apni embarrassment ki wajah se theek se baat nahi kar saka.\n\nLekin meri khamoshi meri ghalti ka excuse nahi hai.\n\nI should have communicated honestly. I am sorry.",
button: "One Important Promise"
},

{
emoji: "🤍",
title: "Your No Matters",
text: "Madam Ji, main ek baat clearly kehna chahta hoon.\n\nAapka NO, NO hi hai.\n\nMujhe aapko kisi bhi baat ke liye force nahi karna chahiye, baar baar insist nahi karna chahiye aur na hi aapko uncomfortable feel karwana chahiye.\n\nAapki choices, comfort aur boundaries mere liye respect ke qabil hain.\n\nI promise to respect your decisions.",
button: "Continue"
},

{
emoji: "🕊️",
title: "No Pressure",
text: "Is website ka matlab yeh nahi ke aapko mujhe forgive karna hai.\n\nNa hi aap par reply dene ki koi responsibility hai.\n\nAap jitna space chahein le sakti hain.\n\nMain sirf apni ghalti accept karna aur sincerely sorry kehna chahta tha.",
button: "A Sweet Good Night"
},

{
emoji: "🌙",
title: "Good Night, Chai Queen",
text: "Good night, Madam Ji! 🥰\n\nMay your dreams be peaceful, your favourite novel be interesting aur aapki chai hamesha perfect ho.\n\nSleep well, Chai Queen! 👑",
button: "Final Chapter"
},

{
emoji: "🌹",
title: "The End, With Respect",
text: "Madam Ji...\n\nThank you for visiting this little world.\n\nMain apni ghalti ko accept karta hoon aur umeed karta hoon ke apne actions se behtar insaan ban sakoon.\n\nAapki happiness, comfort aur decisions important hain.\n\nNo pressure. No expectations.\n\nTake care, Madam Ji. ❤️\n\n— From someone who sincerely wishes you well.",
button: "Read Again",
interactive: "finish"
}

];

let currentPage = 0;

const heading = document.getElementById("heading");
const story = document.getElementById("story");
const emoji = document.getElementById("emoji");
const interactive = document.getElementById("interactive");

function showPage() {

    const page = pages[currentPage];

    heading.innerText = page.title;
    story.innerText = page.text;
    emoji.innerText = page.emoji;

    document.getElementById("counter").innerText =
        String(currentPage + 1).padStart(2, "0") + " / 20";

    document.getElementById("progress").style.width =
        ((currentPage + 1) / 20 * 100) + "%";

    document.getElementById("nextBtn").innerText = page.button;
    document.getElementById("backBtn").disabled = currentPage === 0;

    interactive.innerHTML = "";

    if (page.interactive === "joke") {
        interactive.innerHTML = `
            <button onclick="showJoke()">Tell Me A Joke 😂</button>
            <div id="jokeResult" class="reveal"></div>
        `;
    }

    if (page.interactive === "balloons") {
        interactive.innerHTML = `
            <button class="balloon" onclick="popBalloon(this,0)">🎈</button>
            <button class="balloon" onclick="popBalloon(this,1)">🎈</button>
            <button class="balloon" onclick="popBalloon(this,2)">🎈</button>
            <button class="balloon" onclick="popBalloon(this,3)">🎈</button>
            <div id="balloonResult" class="reveal">
                Pop a balloon to reveal a compliment!
            </div>
        `;
    }

    if (page.interactive === "tea") {
        interactive.innerHTML = `
            <div class="tea">☕</div>
            <div class="reveal">
                A cup of chai, a little peace and a smile.
                What else does a Chai Queen need?
            </div>
        `;
    }

    if (page.interactive === "finish") {
        interactive.innerHTML = `
            <button onclick="restart()">↻ Start Again</button>
        `;
    }
}

function showJoke() {

    const jokes = [
        "Why did chai go to school? Because it wanted to become a TEA-cher! 😂",
        "Chai Queen ka favourite subject? Obviously CHAI-ology! ☕",
        "Why is Madam Ji always the queen? Because even jokes need royalty! 👑",
        "Doctor: Aapko rest ki zaroorat hai. Madam Ji: Pehle chai pila dein! 😂"
    ];

    const random = Math.floor(Math.random() * jokes.length);

    document.getElementById("jokeResult").innerText =
        jokes[random];
}

function popBalloon(button, number) {

    const compliments = [
        "Your cute smile deserves its own sunshine! 😊",
        "Aapki funny personality is truly lovely! 😂",
        "May your life always be filled with happiness and roses! 🌹",
        "Chai Queen, stay happy and keep shining! 👑"
    ];

    button.style.display = "none";

    document.getElementById("balloonResult").innerText =
        compliments[number];
}

function nextPage() {

    if (currentPage < pages.length - 1) {
        currentPage++;
    } else {
        currentPage = 0;
    }

    showPage();
}

function previousPage() {

    if (currentPage > 0) {
        currentPage--;
    }

    showPage();
}

function restart() {
    currentPage = 0;
    showPage();
}

for (let i = 0; i < 12; i++) {

    const petal = document.createElement("div");

    petal.className = "petal";
    petal.innerText = "🌸";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (7 + Math.random() * 8) + "s";

    document.getElementById("petals").appendChild(petal);
}

showPage();
