let allWords = [];

fetch('https://raw.githubusercontent.com/dwyl/english-words/master/words_alpha.txt')
.then(response => response.text()) .then (text=> {
    allWords = text.split('\n')
    console.log("Library Loaded: " + allWords.length + " words ready!");
});
function debounce( func, delay){
    let timeout;
    return function (...args){
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}
//DOM Elements
const debounceInput = document.getElementById("debounceInput");
const debounceLog = document.getElementById("debounceLog");

//Debounce Examle (typing in input)
debounceInput.addEventListener( 
        "input", debounce((e) => {
            const value = e.target.value.toLowerCase().trim();
            debounceLog.innerHTML = "";
            //condition
            if(value.length >= 3){
                const matches  = [];
                for(let i =0; i < allWords.length; i++){
                    if (allWords[i].toLowerCase().startsWith(value)){
                        matches.push(allWords[i]);
                    }
                    if (matches.length >= 10) break;
                }
                if (matches.length > 0){
                    matches.forEach(match => {
                    const div =document.createElement("div");
                    div.textContent = match;
                    div.style.padding = "8px";
                    div.style.backgroundColor = "aliceblue";
                    div.style.borderBottom = "2px solid #eee";
                div.style.cursor = "pointer";
                div.onclick = () => {
                    debounceInput.value = matche;
                    debounceLog.innerHTML = "";
                };
                debounceLog.appendChild(div);
                });

            } else{
                debounceLog.textContent = "No Result Found";
            }
        }

    }, 500));
