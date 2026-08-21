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

tabs.forEach(({ label, render }) => {
	const button = document.createElement("button")
	button.textContent = label
	button.addEventListener("click", () => {
		document.getElementById("content").replaceChildren()
		render()
	})
	nav.appendChild(button)
})

document.body.prepend(nav)
renderHomepage()
