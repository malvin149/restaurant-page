import heroImage from "./hero.jpg"

export function renderHomepage() {
	const container = document.createElement("div")
	container.classList.add("homepage")

	const image = document.createElement("img")
	image.src = heroImage
	image.alt = "Trattoria Bella Signature pasta dish"

	const headLine = document.createElement("h1")
	headLine.textContent = "Trattoria Bella"

	const para = document.createElement("p")
	para.textContent =
		"Authentic Italian cooking in the heart of the city – handmade pasta, wood-fried classics, and recipes passed down through generations."

	container.append(image, headLine, para)
	document.getElementById("content").appendChild(container)
}
