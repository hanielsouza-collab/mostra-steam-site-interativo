document.addEventListener("DOMContentLoaded", () => {

const EASE = "cubic-bezier(0.25, 0.8, 0.25, 1)"

function safeQuery(s){
return document.querySelector(s)
}

function safeAll(s){
return document.querySelectorAll(s)
}

function animateTitle(el){
if(!el) return

el.style.opacity = "0"
el.style.transform = "translateY(20px)"

setTimeout(() => {
el.style.transition = `all .8s ${EASE}`
el.style.opacity = "1"
el.style.transform = "translateY(0)"
}, 100)

setInterval(() => {
el.style.transition = `all 2.5s ${EASE}`
el.style.transform = "translateY(-6px)"

setTimeout(() => {
el.style.transform = "translateY(0)"
}, 1200)

}, 3000)
}

safeAll(".left h1, .tag, .download-box h1, .account-left h1").forEach(el => {
animateTitle(el)
})

const heroTitle = safeQuery(".left h1")

if(heroTitle){
setInterval(() => {
if(Math.random() > 0.7){
heroTitle.style.textShadow = `
0 0 20px rgba(0,184,240,.8),
2px 0 red,
-2px 0 blue
`

setTimeout(() => {
heroTitle.style.textShadow = `
0 0 14px rgba(0,184,240,.35),
0 0 40px rgba(0,184,240,.15)
`
}, 120)
}
}, 2000)
}

const slides = safeQuery("#slides")

if(slides){
let index = 0
const total = slides.children.length

let interval = setInterval(next, 4000)

function next(){
index = (index + 1) % total
slides.style.transition = `transform .8s ${EASE}`
slides.style.transform = `translateX(-${index * 100}%)`
}

slides.addEventListener("mouseenter", () => clearInterval(interval))
slides.addEventListener("mouseleave", () => {
interval = setInterval(next, 4000)
})
}

safeAll(".read-more").forEach(btn => {
btn.addEventListener("click", () => {

const more = btn.nextElementSibling
if(!more) return

if(more.style.maxHeight){
more.style.maxHeight = null
btn.innerText = "Ler mais"
}else{
more.style.transition = `max-height .5s ${EASE}`
more.style.maxHeight = more.scrollHeight + "px"
btn.innerText = "Mostrar menos"
}

})
})

safeAll(".update-item").forEach((item, i) => {

item.style.opacity = "0"
item.style.transform = "translateY(20px)"

setTimeout(() => {
item.style.transition = `all .6s ${EASE}`
item.style.opacity = "1"
item.style.transform = "translateY(0)"
}, i * 120)

})

const userIcon = safeQuery("#userIcon")
const userMenu = safeQuery("#userMenu")

if(userIcon && userMenu){

userIcon.addEventListener("click", (e) => {
e.stopPropagation()
userMenu.classList.toggle("active")
})

document.addEventListener("click", (e) => {
if(!userMenu.contains(e.target)){
userMenu.classList.remove("active")
}
})

}

const loginBtn = safeQuery(".login-box .primary")

if(loginBtn){

loginBtn.addEventListener("click", (e) => {
e.preventDefault()

const email = safeQuery(".login-box input[type='email']")
const senha = safeQuery(".login-box input[type='password']")
const msg = safeQuery("#loginMsg")

if(!email || !senha || !msg) return

if(!email.value || !senha.value){
msg.innerText = "Preencha todos os campos"
msg.style.color = "#ff4d4d"
shake(loginBtn)
return
}

msg.innerText = "Entrando..."
msg.style.color = "#9aa6b2"

loginBtn.disabled = true

setTimeout(() => {

if(email.value.includes("@") && senha.value.length >= 4){
msg.innerText = "Login realizado com sucesso"
msg.style.color = "#00B8F0"
}else{
msg.innerText = "Credenciais inválidas"
msg.style.color = "#ff4d4d"
shake(loginBtn)
}

loginBtn.disabled = false

}, 1200)

})

}

function shake(el){
el.style.transition = "transform .1s"
el.style.transform = "translateX(-5px)"

setTimeout(() => el.style.transform = "translateX(5px)", 100)
setTimeout(() => el.style.transform = "translateX(0)", 200)
}

})
const saveBtn = document.getElementById("saveSettings")

if(saveBtn){

saveBtn.addEventListener("click", () => {

const msg = document.getElementById("configMsg")

msg.innerText = "Salvando..."
msg.style.color = "#9aa6b2"

setTimeout(() => {
msg.innerText = "Configurações salvas com sucesso"
msg.style.color = "#00B8F0"
}, 800)

})

}