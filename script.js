const btn_quote = document.getElementById('get-quote');
const btn_copy = document.getElementById('copy-quote');
const quote = document.getElementById('text');
const author = document.getElementById('author');
const Api_url = 'https://dummyjson.com/quotes/random';
quote.textContent = "Click the button to get a random quote!";
author.textContent = "";


async function getQuote() {
    try {
        quote.textContent = "Loading...";
        author.textContent = "";

        const response = await fetch(Api_url);
        const data = await response.json();

        console.log(data);
        quote.textContent = data.quote;
        author.textContent = data.author;
        btn_quote.textContent = "New Quote";
        
    }
    catch (error) {
        console.error("Error fetching quote:", error);
        quote.textContent = "Failed to load quote.";
    }

}


btn_quote.addEventListener('click', getQuote);

btn_copy.addEventListener('click', () => {
    const textToCopy = `"${quote.textContent}" - ${author.textContent}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
        btn_copy.textContent = "Copied!";
        btn_copy.disabled = true;
        btn_copy.style.backgroundColor = "#4CAF50";
        setTimeout(() => {
            btn_copy.textContent = "Copy Quote";
            btn_copy.disabled = false;
            btn_copy.style.backgroundColor = "";
        }, 2000);
    }).catch((error) => {
        console.error("Error copying text:", error);
    });
});