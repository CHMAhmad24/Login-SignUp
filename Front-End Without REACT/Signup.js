const container = document.querySelector('.container')
const Register_BTN = document.querySelector('.Register_BTN')
const Login_BTN = document.querySelector('.Login_BTN')

Register_BTN.addEventListener('click', () => {
    container.classList.add('active')
})
Login_BTN.addEventListener('click', () => {
    container.classList.remove('active')
})