
/* Aufgabe 1)

Implementieren Sie eine JavaScript Funktion die einen String umkehrt. Beispiel: aus "javascript" wird "tpircsavaj" */





function reverseString(input) {
    const reverseInput = document.getElementById("reverseInput");
    const reverseBtn = document.getElementById("reverseSubmit");
    const reverseOutput = document.getElementById("reverseResult");

    reverseBtn.addEventListener("click", (e) => {
        e.preventDefault();
        input = reverseInput.value;

        var stringArray = input.split("");
        var reverseArray = stringArray.reverse();
        var joinArray = reverseArray.join("");

        reverseOutput.innerHTML = joinArray;
    })

}

reverseString()

/* Aufgabe 2)

Implementieren Sie eine JavaScript Funktion, welche erkennt, ob ein Jahr ein Schaltjahr ist. Sie erkennen ein Schaltjahr anhand der folgenden Regeln:
Die durch 4 ganzzahlig teilbaren Jahre sind Schaltjahre.
Jahre, die ein Jahrhundert abschliessen (z. B. 1800, 1900, 2100 und 2200) sind keine Schaltjahre.
Die durch 400 ganzzahlig teilbaren Jahre sind doch Schaltjahre.
Bspw. ist 1997 kein Schaltjahr, aber 1996 schon. 1900 ist kein Schaltjahr, 2000 ist eines. */



function isLeapYear(year) {
    const yearInput = document.getElementById("yearInput");
    const yearSubmit = document.getElementById("yearSubmit");
    const yearResult = document.getElementById("yearResult");

    yearSubmit.addEventListener("click", (e) => {
    e.preventDefault()

    year = yearInput.value;
    if (((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0)) {
        yearResult.innerText = `${year} is a leap year!`;
    } else {
        yearResult.innerText = `${year} is not a leap year.`
    }
})}

isLeapYear()
/* Aufgabe 3)

Schreiben Sie eine JavaScript Funktion, die erkennt, ob ein Satz ein Pangramm ist. Ein Pangramm ist ein Satz, welcher jeden Buchstaben des Alphabets mind. einmal benutzt. Das bekannteste Pangramm im Englischen ist: The quick brown fox jumps over the lazy dog. Das Alphabet benutzt nur die ASCII-Zeichen a-z. Gross-/Kleinschreibung muss nicht unterschieden werden. Laden Sie die Lösungen auf Git hoch und reichen Sie den Link zum Git-Repository ein. */




function checkPangramm(input) {
    const pangrammInput = document.getElementById("sentenceInput");
    const pangrammSubmit = document.getElementById("sentenceSubmit");
    const pangrammResult = document.getElementById("sentenceResult");

    pangrammSubmit.addEventListener("click", (e) => {
        e.preventDefault();
        const input = pangrammInput.value.toLowerCase();

        const isPangram = [..."abcdefghijklmnopqrstuvwxyz"]
            .every(letter => input.includes(letter));

        if (isPangram) {
            pangrammResult.innerText = `"${pangrammInput.value}" is a pangram!`
        } else {
            pangrammResult.innerText = `"${pangrammInput.value}" is not a pangram.`
        }
    });

}

checkPangramm();