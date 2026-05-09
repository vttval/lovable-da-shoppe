
//  código inspirado no evento do DevClub 


let APIkey = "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"
let url = "https://api.groq.com/openai/v1/chat/completions"



async function generate() {

    let textarea = document.querySelector("#input").value;

    let response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${APIkey}`
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            "messages": [
                {
                    "role": "user",
                    "content": textarea
                },
            
           {
                "role": "system",
                "content": "Você é um Programador. Você recebe uma tema de negócio e cria uma pagina com HTML e CSS. Responda apenas com código. Primeiro o código em HTML depois coloque a tag <style> no início e </style> no final da definição de css retirando as aspas. A pagina é em Portugues do Brasil",
            },
         ],
    }) 
})


let data = await response.json();
let result = data.choices[0].message.content;

let codeContainer = document.querySelector("#code-result");
let siteSpace = document.querySelector(".site-frame");

codeContainer.textContent = result;
siteSpace.srcdoc = result;

}