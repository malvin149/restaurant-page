const dishes = [
	{
		name: "Bruschetta al Pomodoro",
		description: "Grilled bread, ripe tomatoes, garlic, fresh basil, olive oil",
		price: "$8",
	},
	{
		name: "Margherita Pizza",
		description: "San Marzano tomatoes, fresh mozzarella, basil",
		price: "$14",
	},
	{
		name: "Spaghetti Carbonara",
		description: "Guanciale, egg, pecorino romano, black pepper",
		price: "$16",
	},
	{
		name: "Lasagna alla Bolognese",
		description: "Layered pasta, slow-cooked beef ragú, béchamel",
		price: "$18",
	},
	{
		name: "Tiramisu",
		description: "Espresso-soaked ladyfingers, mascarpone cream, cocoa",
		price: "$9",
	},
]

export function renderMenu() {
	const container = document.createElement("div")
	container.classList.add("menu")

	dishes.forEach((dish) => {
		const item = document.createElement("div")
		item.classList.add("dish")

		const name = document.createElement("h3")
		name.textContent = dish.name

		const description = document.createElement("p")
		description.textContent = dish.description

		const price = document.createElement("span")
		price.textContent = dish.price

		item.append(name, description, price)
		container.appendChild(item)
	})

	document.getElementById("content").appendChild(container)
}
