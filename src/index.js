import "./style.css"
import { renderHomepage } from "./homepage"
import { renderMenu } from "./menu"
import { renderContact } from "./contact"

const tabs = [
	{ label: "Home", render: renderHomepage },
	{ label: "Menu", render: renderMenu },
	{ label: "Contact", render: renderContact },
]

const nav = document.createElement("nav")
const buttons = []

tabs.forEach(({ label, render }) => {
	const button = document.createElement("button")
	button.textContent = label
	button.addEventListener("click", () => {
		document.getElementById("content").replaceChildren()
		render()
		buttons.forEach((btn) => btn.classList.remove("active"))
		button.classList.add("active")
	})
	buttons.push(button)
	nav.appendChild(button)
})

document.body.prepend(nav)
buttons[0].classList.add("active")
renderHomepage()
