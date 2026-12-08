
let quotes = [
    {
        quote: "Believe in yourself.",
        author: "Unknown"
    },
    {
        quote: "Practice makes a man perfect.",
        author: "Unknown"
    },
    {
        quote: "Never give up on your dreams.",
        author: "Naruto Uzumaki"
    },
    {
        quote: "Success comes from hard work.",
        author: "Unknown"
    },
    {
        quote: "Learning never ends.",
        author: "Leonardo da Vinci"
    }
]
letbutton = document.getElementById("quoteBtn")
button.addEventListener("click", function() {

    let randomIndex = Math.floor(Math.random() * quotes.length);

    let randomQuote = quotes[randomIndex];

    document.getElementById("quote").innerHTML =
        randomQuote.quote;

    document.getElementById("author").innerHTML =
        "- " + randomQuote.author;

});
