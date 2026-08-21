export function renderContact() {
	const container = document.createElement("div")
	container.classList.add("contact")

	const heading = document.createElement("h1")
	heading.textContent = "Visit Us"

	const info = document.createElement("address")
	info.classList.add("contact-info")

	const restaurantName = document.createElement("p")
	restaurantName.textContent = "Trattoria Bella"

	const street = document.createElement("p")
	street.textContent = "12 Independence Avenue, Accra"

	const phone = document.createElement("p")
	phone.textContent = "Phone: +233 20 123 4567"

	const hour = document.createElement("p")
	hour.textContent = "Open Tue-Sun, 11am - 10pm"

	const credit = document.createElement("p")
	credit.classList.add("photo-credit")

	const photographerLink = document.createElement("a")
	photographerLink.href =
		"https://unsplash.com/@brunabranco?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
	photographerLink.textContent = "Bruno Branco"

	const unsplashLink = document.createElement("a")
	unsplashLink.href =
		"https://unsplash.com/photos/pasta-on-plate-with-fork-t8hTmte4O_g?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
	unsplashLink.textContent = "Unsplash"

	info.append(restaurantName, street, phone, hour)
	credit.append("Photo by ", photographerLink, " on ", unsplashLink)
	container.append(heading, info, credit)
	document.getElementById("content").appendChild(container)
}
