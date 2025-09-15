let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice = document.querySelector("#recognition")

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.volume = 1
    text_speak.lang = "hi-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe() {
    let day = new Date()
    let hours = day.getHours()
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir")
    }
    else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon sir")
    }
    else {
        speak("Good Evening Sir")
    }
}
window.addEventListener('load', () => {
    wishMe()
})
let speechRecognition = window.speechRecognition || window.webkitSpeechRecognition
let recognition = new speechRecognition()
recognition.onresult = (event) => {
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText = transcript
    takeCommand(transcript.toLowerCase())

}
btn.addEventListener("click", () => {
    recognition.start()
    btn.style.display = "none"
    voice.style.display = "block"
})
function takeCommand(message) {
   
        btn.style.display = "block"
        voice.style.display = "none"
        if (message.includes("hello") || message.includes("hey") || message.includes("hii") || message.includes("hay")) {
            speak("hello sir,what can i help you?")
        }

        else if (message.includes("who are you") || message.includes("tell me about yourself") || message.includes("who develops you")) {
            speak("i am voice assistant , created by Rahul sir")
        }
        else if (message.includes("what is your name") || message.includes("your name")) {
            speak("my name is raahi")
        }
        else if (message.includes("How are you") || message.includes("how r u")) {
            speak("i am fine , what about you")
        }
        
        else if (message.includes("open")) {
            let toOpen = message.replace("open ", "")
            speak("opening" + toOpen)
            if (toOpen.includes("calculator") || toOpen.includes("whatsapp")) {
                window.open(`${toOpen}://`)
            }
            else {
                window.open(`https://www.${toOpen}.com/`)
            }

        }

        else if (message.includes("time")) {
            let time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" })
            speak(time)
        }
        else if (message.includes("date")) {
            let date = new Date().toLocaleString(undefined, { day: "numeric", month: "short" })
            speak(date)
        }

        else {
            let finalText = "this is what i found on internet regarding" + message.replace("raahi", " ") || message.replace("rahi", " ")
            speak(finalText)
            window.open(`https://www.google.com/search?q=${message}`)
        }

    }
