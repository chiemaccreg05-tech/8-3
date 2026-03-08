// Thay đổi nội dung búc thư ở đây
var letterContent = "Đây là nội dung của bức thư mà người ấy sẽ đọc được. Hãy viết gì đó cho người đó thôi nào. Cảm ơn bạn đã xem"

// Tốc độ viết chữ. Số càng nhỏ tốc độ càng nhanh. 50 là tốc độ khá phù hợp
durationWrite = 50 

// Hiệu ứng gõ chữ

function effectWrite () {
    var boxLetter = document.querySelector(".letterContent")
    letterContentSplited = letterContent.split("")
    
    letterContentSplited.forEach((val, index) => {
        setTimeout(() => {
            boxLetter.innerHTML += val    
        }, durationWrite* index)
    })
}

window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".container").classList.add("active")
    }, 500)
})

var openBtn = document.querySelector(".openBtn")
function addTapListener(el, handler) {
    if (!el) return
    let handled = false
    el.addEventListener('touchend', (e) => {
        handled = true
        handler(e)
    }, {passive: true})
    el.addEventListener('click', (e) => {
        if (handled) { handled = false; return }
        handler(e)
    })
}

addTapListener(openBtn, () => {
    window.location.href = './heart-animation-main/index.html'
})

var cardValentine = document.querySelector(".cardValentine")

addTapListener(cardValentine, () => {
    if (!cardValentine) return
    cardValentine.classList.toggle("open")

    if (cardValentine.className.indexOf("open") != -1) {
        setTimeout(effectWrite, 500)
    } else {
        setTimeout(() => {
            var letter = document.querySelector(".letterContent")
            if (letter) letter.innerHTML = ""
        }, 1000)
    }
})