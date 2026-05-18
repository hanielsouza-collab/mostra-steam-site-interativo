document.addEventListener("DOMContentLoaded", () => {

const EASE = "cubic-bezier(0.25, 0.8, 0.25, 1)"

/* =========================
   STORAGE
========================= */

const getUsers = () => {
try {
return JSON.parse(localStorage.getItem("vigilante_users")) || []
} catch {
return []
}
}

const saveUsers = (users) => {
localStorage.setItem("vigilante_users", JSON.stringify(users))
}

const getSession = () => {
try {
return JSON.parse(localStorage.getItem("vigilante_session"))
} catch {
return null
}
}

const setSession = (user) => {
localStorage.setItem("vigilante_session", JSON.stringify(user))
}

const clearSession = () => {
localStorage.removeItem("vigilante_session")
}

/* =========================
   ANIMAÇÃO DE TÍTULOS (ORIGINAL MELHORADO)
========================= */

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

document.querySelectorAll(".left h1, .tag, .download-box h1, .account-left h1")
.forEach(animateTitle)

/* =========================
   GLITCH SUAVE (MELHORADO DO ORIGINAL)
========================= */

const heroTitle = document.querySelector(".left h1")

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

/* =========================
   SLIDER INDEX (ESTÁVEL)
========================= */

const slides = document.querySelector("#slides")

if(slides && slides.children.length > 0){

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

/* =========================
   READ MORE (DOWNLOAD)
========================= */

document.querySelectorAll(".read-more").forEach(btn => {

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

/* =========================
   ENTRADA ANIMADA DOS CARDS
========================= */

document.querySelectorAll(".update-item").forEach((item, i) => {

item.style.opacity = "0"
item.style.transform = "translateY(20px)"

setTimeout(() => {
item.style.transition = `all .6s ${EASE}`
item.style.opacity = "1"
item.style.transform = "translateY(0)"
}, i * 120)

})

/* =========================
   LOGIN
========================= */

const loginBtn = document.querySelector(".login-box .primary")

if(loginBtn){

loginBtn.addEventListener("click", (e) => {
e.preventDefault()

const email = document.querySelector(".login-box input[type='email']")
const senha = document.querySelector(".login-box input[type='password']")
const msg = document.querySelector("#loginMsg")

if(!email || !senha || !msg) return

if(!email.value || !senha.value){
msg.innerText = "Preencha todos os campos"
msg.style.color = "#ff4d4d"
shake(loginBtn)
return
}

let users = getUsers()

if(users.length === 0){
users = [{
nome: "Admin",
email: "admin@admin.com",
senha: "1234"
}]
saveUsers(users)
}

const user = users.find(u =>
u.email === email.value && u.senha === senha.value
)

if(!user){
msg.innerText = "Credenciais inválidas"
msg.style.color = "#ff4d4d"
shake(loginBtn)
return
}

setSession(user)

msg.innerText = "Login realizado com sucesso"
msg.style.color = "#00B8F0"

setTimeout(() => {
window.location.href = "index.html"
}, 1000)

})

}

/* =========================
   CADASTRO
========================= */

const cadastroBtn = document.querySelector("#btnCadastro")

if(cadastroBtn){

cadastroBtn.addEventListener("click", (e) => {
e.preventDefault()

const nome = document.querySelector("#nome")
const email = document.querySelector("#email")
const senha = document.querySelector("#senha")
const msg = document.querySelector("#cadastroMsg")

if(!nome || !email || !senha || !msg) return

if(!nome.value || !email.value || !senha.value){
msg.innerText = "Preencha todos os campos"
msg.style.color = "#ff4d4d"
shake(cadastroBtn)
return
}

let users = getUsers()

if(users.find(u => u.email === email.value)){
msg.innerText = "Usuário já existe"
msg.style.color = "#ff4d4d"
return
}

users.push({
nome: nome.value,
email: email.value,
senha: senha.value
})

saveUsers(users)

msg.innerText = "Cadastro realizado com sucesso"
msg.style.color = "#00B8F0"

setTimeout(() => {
window.location.href = "conta.html"
}, 1000)

})

}

/* =========================
   USUÁRIO NO MENU
========================= */

const session = getSession()
const userMenu = document.querySelector(".user-menu")

if(session && userMenu){

const box = document.createElement("div")
box.innerText = session.nome
box.style.padding = "10px"
box.style.color = "#00B8F0"
box.style.fontSize = "12px"
box.style.borderBottom = "1px solid rgba(255,255,255,.1)"

userMenu.prepend(box)

}

/* =========================
   LOGOUT
========================= */

const logout = document.querySelector(".user-menu a[href='#']")

if(logout){

logout.addEventListener("click", (e) => {
e.preventDefault()
clearSession()
window.location.href = "conta.html"
})

}

/* =========================
   PROTEÇÃO DE PÁGINAS
========================= */

const sessionCheck = getSession()

const page = window.location.pathname.split("/").pop()

const protectedPages = ["index.html", "download.html", "sobre.html", "configuracao.html"]

if(protectedPages.includes(page) && !sessionCheck){
window.location.href = "conta.html"
}

/* =========================
   MENU ATIVO
========================= */

document.querySelectorAll("nav a").forEach(link => {

if(link.getAttribute("href") === page){
link.classList.add("ativo")
}

})

/* =========================
   SHAKE (ORIGINAL MELHORADO)
========================= */

function shake(el){

if(!el) return

el.style.transition = "transform .1s"
el.style.transform = "translateX(-5px)"

setTimeout(() => el.style.transform = "translateX(5px)", 100)
setTimeout(() => el.style.transform = "translateX(0)", 200)

}

})
const userIcon = document.querySelector("#userIcon")
const userMenu = document.querySelector("#userMenu")

if(userIcon && userMenu){

userIcon.addEventListener("click", (e) => {
e.stopPropagation()
userMenu.classList.toggle("active")
})

document.addEventListener("click", (e) => {
if(!userMenu.contains(e.target) && !userIcon.contains(e.target)){
userMenu.classList.remove("active")
}
})

}