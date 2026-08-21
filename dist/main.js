/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderContact: () => (/* binding */ renderContact)\n/* harmony export */ });\nfunction renderContact() {\n\tconst container = document.createElement(\"div\")\n\tcontainer.classList.add(\"contact\")\n\n\tconst heading = document.createElement(\"h1\")\n\theading.textContent = \"Visit Us\"\n\n\tconst info = document.createElement(\"address\")\n\tinfo.classList.add(\"contact-info\")\n\n\tconst restaurantName = document.createElement(\"p\")\n\trestaurantName.textContent = \"Trattoria Bella\"\n\n\tconst street = document.createElement(\"p\")\n\tstreet.textContent = \"12 Independence Avenue, Accra\"\n\n\tconst phone = document.createElement(\"p\")\n\tphone.textContent = \"Phone: +233 20 123 4567\"\n\n\tconst hour = document.createElement(\"p\")\n\thour.textContent = \"Open Tue-Sun, 11am - 10pm\"\n\n\tconst credit = document.createElement(\"p\")\n\tcredit.classList.add(\"photo-credit\")\n\n\tconst photographerLink = document.createElement(\"a\")\n\tphotographerLink.href =\n\t\t\"https://unsplash.com/@brunabranco?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\"\n\tphotographerLink.textContent = \"Bruno Branco\"\n\n\tconst unsplashLink = document.createElement(\"a\")\n\tunsplashLink.href =\n\t\t\"https://unsplash.com/photos/pasta-on-plate-with-fork-t8hTmte4O_g?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\"\n\tunsplashLink.textContent = \"Unsplash\"\n\n\tinfo.append(restaurantName, street, phone, hour)\n\tcredit.append(\"Photo by \", photographerLink, \" on \", unsplashLink)\n\tcontainer.append(heading, info, credit)\n\tdocument.getElementById(\"content\").appendChild(container)\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29udGFjdC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQU87QUFDUDtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9jb250YWN0LmpzP2Q1NjUiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGZ1bmN0aW9uIHJlbmRlckNvbnRhY3QoKSB7XG5cdGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcblx0Y29udGFpbmVyLmNsYXNzTGlzdC5hZGQoXCJjb250YWN0XCIpXG5cblx0Y29uc3QgaGVhZGluZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKVxuXHRoZWFkaW5nLnRleHRDb250ZW50ID0gXCJWaXNpdCBVc1wiXG5cblx0Y29uc3QgaW5mbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJhZGRyZXNzXCIpXG5cdGluZm8uY2xhc3NMaXN0LmFkZChcImNvbnRhY3QtaW5mb1wiKVxuXG5cdGNvbnN0IHJlc3RhdXJhbnROYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIilcblx0cmVzdGF1cmFudE5hbWUudGV4dENvbnRlbnQgPSBcIlRyYXR0b3JpYSBCZWxsYVwiXG5cblx0Y29uc3Qgc3RyZWV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIilcblx0c3RyZWV0LnRleHRDb250ZW50ID0gXCIxMiBJbmRlcGVuZGVuY2UgQXZlbnVlLCBBY2NyYVwiXG5cblx0Y29uc3QgcGhvbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKVxuXHRwaG9uZS50ZXh0Q29udGVudCA9IFwiUGhvbmU6ICsyMzMgMjAgMTIzIDQ1NjdcIlxuXG5cdGNvbnN0IGhvdXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKVxuXHRob3VyLnRleHRDb250ZW50ID0gXCJPcGVuIFR1ZS1TdW4sIDExYW0gLSAxMHBtXCJcblxuXHRjb25zdCBjcmVkaXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKVxuXHRjcmVkaXQuY2xhc3NMaXN0LmFkZChcInBob3RvLWNyZWRpdFwiKVxuXG5cdGNvbnN0IHBob3RvZ3JhcGhlckxpbmsgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYVwiKVxuXHRwaG90b2dyYXBoZXJMaW5rLmhyZWYgPVxuXHRcdFwiaHR0cHM6Ly91bnNwbGFzaC5jb20vQGJydW5hYnJhbmNvP3V0bV9zb3VyY2U9dW5zcGxhc2gmdXRtX21lZGl1bT1yZWZlcnJhbCZ1dG1fY29udGVudD1jcmVkaXRDb3B5VGV4dFwiXG5cdHBob3RvZ3JhcGhlckxpbmsudGV4dENvbnRlbnQgPSBcIkJydW5vIEJyYW5jb1wiXG5cblx0Y29uc3QgdW5zcGxhc2hMaW5rID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFcIilcblx0dW5zcGxhc2hMaW5rLmhyZWYgPVxuXHRcdFwiaHR0cHM6Ly91bnNwbGFzaC5jb20vcGhvdG9zL3Bhc3RhLW9uLXBsYXRlLXdpdGgtZm9yay10OGhUbXRlNE9fZz91dG1fc291cmNlPXVuc3BsYXNoJnV0bV9tZWRpdW09cmVmZXJyYWwmdXRtX2NvbnRlbnQ9Y3JlZGl0Q29weVRleHRcIlxuXHR1bnNwbGFzaExpbmsudGV4dENvbnRlbnQgPSBcIlVuc3BsYXNoXCJcblxuXHRpbmZvLmFwcGVuZChyZXN0YXVyYW50TmFtZSwgc3RyZWV0LCBwaG9uZSwgaG91cilcblx0Y3JlZGl0LmFwcGVuZChcIlBob3RvIGJ5IFwiLCBwaG90b2dyYXBoZXJMaW5rLCBcIiBvbiBcIiwgdW5zcGxhc2hMaW5rKVxuXHRjb250YWluZXIuYXBwZW5kKGhlYWRpbmcsIGluZm8sIGNyZWRpdClcblx0ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjb250ZW50XCIpLmFwcGVuZENoaWxkKGNvbnRhaW5lcilcbn1cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/contact.js\n\n}");

/***/ },

/***/ "./src/homepage.js"
/*!*************************!*\
  !*** ./src/homepage.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderHomepage: () => (/* binding */ renderHomepage)\n/* harmony export */ });\n/* harmony import */ var _hero_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./hero.jpg */ \"./src/hero.jpg\");\n\n\nfunction renderHomepage() {\n\tconst container = document.createElement(\"div\")\n\tcontainer.classList.add(\"homepage\")\n\n\tconst image = document.createElement(\"img\")\n\timage.src = _hero_jpg__WEBPACK_IMPORTED_MODULE_0__\n\timage.alt = \"Trattoria Bella Signature pasta dish\"\n\n\tconst headLine = document.createElement(\"h1\")\n\theadLine.textContent = \"Trattoria Bella\"\n\n\tconst para = document.createElement(\"p\")\n\tpara.textContent =\n\t\t\"Authentic Italian cooking in the heart of the city – handmade pasta, wood-fried classics, and recipes passed down through generations.\"\n\n\tcontainer.append(image, headLine, para)\n\tdocument.getElementById(\"content\").appendChild(container)\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZXBhZ2UuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBa0M7O0FBRTNCO0FBQ1A7QUFDQTs7QUFFQTtBQUNBLGFBQWEsc0NBQVM7QUFDdEI7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL2hvbWVwYWdlLmpzPzE3YmQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGhlcm9JbWFnZSBmcm9tIFwiLi9oZXJvLmpwZ1wiXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXJIb21lcGFnZSgpIHtcblx0Y29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuXHRjb250YWluZXIuY2xhc3NMaXN0LmFkZChcImhvbWVwYWdlXCIpXG5cblx0Y29uc3QgaW1hZ2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpXG5cdGltYWdlLnNyYyA9IGhlcm9JbWFnZVxuXHRpbWFnZS5hbHQgPSBcIlRyYXR0b3JpYSBCZWxsYSBTaWduYXR1cmUgcGFzdGEgZGlzaFwiXG5cblx0Y29uc3QgaGVhZExpbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIilcblx0aGVhZExpbmUudGV4dENvbnRlbnQgPSBcIlRyYXR0b3JpYSBCZWxsYVwiXG5cblx0Y29uc3QgcGFyYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpXG5cdHBhcmEudGV4dENvbnRlbnQgPVxuXHRcdFwiQXV0aGVudGljIEl0YWxpYW4gY29va2luZyBpbiB0aGUgaGVhcnQgb2YgdGhlIGNpdHkg4oCTIGhhbmRtYWRlIHBhc3RhLCB3b29kLWZyaWVkIGNsYXNzaWNzLCBhbmQgcmVjaXBlcyBwYXNzZWQgZG93biB0aHJvdWdoIGdlbmVyYXRpb25zLlwiXG5cblx0Y29udGFpbmVyLmFwcGVuZChpbWFnZSwgaGVhZExpbmUsIHBhcmEpXG5cdGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiY29udGVudFwiKS5hcHBlbmRDaGlsZChjb250YWluZXIpXG59XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/homepage.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _homepage__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepage */ \"./src/homepage.js\");\n/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu */ \"./src/menu.js\");\n/* harmony import */ var _contact__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact */ \"./src/contact.js\");\n\n\n\n\n\nconst tabs = [\n\t{ label: \"Home\", render: _homepage__WEBPACK_IMPORTED_MODULE_0__.renderHomepage },\n\t{ label: \"Menu\", render: _menu__WEBPACK_IMPORTED_MODULE_1__.renderMenu },\n\t{ label: \"Contact\", render: _contact__WEBPACK_IMPORTED_MODULE_2__.renderContact },\n]\n\nconst nav = document.createElement(\"nav\")\nconst buttons = []\n\ntabs.forEach(({ label, render }) => {\n\tconst button = document.createElement(\"button\")\n\tbutton.textContent = label\n\tbutton.addEventListener(\"click\", () => {\n\t\tdocument.getElementById(\"content\").replaceChildren()\n\t\trender()\n\t\tbuttons.forEach((btn) => btn.classList.remove(\"active\"))\n\t\tbutton.classList.add(\"active\")\n\t})\n\tbuttons.push(button)\n\tnav.appendChild(button)\n})\n\ndocument.body.prepend(nav)\nbuttons[0].classList.add(\"active\")\n;(0,_homepage__WEBPACK_IMPORTED_MODULE_0__.renderHomepage)()\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFvQjtBQUN1QjtBQUNSO0FBQ007O0FBRXpDO0FBQ0EsR0FBRyx1QkFBdUIscURBQWMsRUFBRTtBQUMxQyxHQUFHLHVCQUF1Qiw2Q0FBVSxFQUFFO0FBQ3RDLEdBQUcsMEJBQTBCLG1EQUFhLEVBQUU7QUFDNUM7O0FBRUE7QUFDQTs7QUFFQSxnQkFBZ0IsZUFBZTtBQUMvQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0EsQ0FBQzs7QUFFRDtBQUNBO0FBQ0EsMERBQWMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaW5kZXguanM/YjYzNSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgXCIuL3N0eWxlLmNzc1wiXG5pbXBvcnQgeyByZW5kZXJIb21lcGFnZSB9IGZyb20gXCIuL2hvbWVwYWdlXCJcbmltcG9ydCB7IHJlbmRlck1lbnUgfSBmcm9tIFwiLi9tZW51XCJcbmltcG9ydCB7IHJlbmRlckNvbnRhY3QgfSBmcm9tIFwiLi9jb250YWN0XCJcblxuY29uc3QgdGFicyA9IFtcblx0eyBsYWJlbDogXCJIb21lXCIsIHJlbmRlcjogcmVuZGVySG9tZXBhZ2UgfSxcblx0eyBsYWJlbDogXCJNZW51XCIsIHJlbmRlcjogcmVuZGVyTWVudSB9LFxuXHR7IGxhYmVsOiBcIkNvbnRhY3RcIiwgcmVuZGVyOiByZW5kZXJDb250YWN0IH0sXG5dXG5cbmNvbnN0IG5hdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJuYXZcIilcbmNvbnN0IGJ1dHRvbnMgPSBbXVxuXG50YWJzLmZvckVhY2goKHsgbGFiZWwsIHJlbmRlciB9KSA9PiB7XG5cdGNvbnN0IGJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIilcblx0YnV0dG9uLnRleHRDb250ZW50ID0gbGFiZWxcblx0YnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG5cdFx0ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjb250ZW50XCIpLnJlcGxhY2VDaGlsZHJlbigpXG5cdFx0cmVuZGVyKClcblx0XHRidXR0b25zLmZvckVhY2goKGJ0bikgPT4gYnRuLmNsYXNzTGlzdC5yZW1vdmUoXCJhY3RpdmVcIikpXG5cdFx0YnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJhY3RpdmVcIilcblx0fSlcblx0YnV0dG9ucy5wdXNoKGJ1dHRvbilcblx0bmF2LmFwcGVuZENoaWxkKGJ1dHRvbilcbn0pXG5cbmRvY3VtZW50LmJvZHkucHJlcGVuZChuYXYpXG5idXR0b25zWzBdLmNsYXNzTGlzdC5hZGQoXCJhY3RpdmVcIilcbnJlbmRlckhvbWVwYWdlKClcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderMenu: () => (/* binding */ renderMenu)\n/* harmony export */ });\nconst dishes = [\n\t{\n\t\tname: \"Bruschetta al Pomodoro\",\n\t\tdescription: \"Grilled bread, ripe tomatoes, garlic, fresh basil, olive oil\",\n\t\tprice: \"$8\",\n\t},\n\t{\n\t\tname: \"Margherita Pizza\",\n\t\tdescription: \"San Marzano tomatoes, fresh mozzarella, basil\",\n\t\tprice: \"$14\",\n\t},\n\t{\n\t\tname: \"Spaghetti Carbonara\",\n\t\tdescription: \"Guanciale, egg, pecorino romano, black pepper\",\n\t\tprice: \"$16\",\n\t},\n\t{\n\t\tname: \"Lasagna alla Bolognese\",\n\t\tdescription: \"Layered pasta, slow-cooked beef ragú, béchamel\",\n\t\tprice: \"$18\",\n\t},\n\t{\n\t\tname: \"Tiramisu\",\n\t\tdescription: \"Espresso-soaked ladyfingers, mascarpone cream, cocoa\",\n\t\tprice: \"$9\",\n\t},\n]\n\nfunction renderMenu() {\n\tconst container = document.createElement(\"div\")\n\tcontainer.classList.add(\"menu\")\n\n\tdishes.forEach((dish) => {\n\t\tconst item = document.createElement(\"div\")\n\t\titem.classList.add(\"dish\")\n\n\t\tconst name = document.createElement(\"h3\")\n\t\tname.textContent = dish.name\n\n\t\tconst description = document.createElement(\"p\")\n\t\tdescription.textContent = dish.description\n\n\t\tconst price = document.createElement(\"span\")\n\t\tprice.textContent = dish.price\n\n\t\titem.append(name, description, price)\n\t\tcontainer.appendChild(item)\n\t})\n\n\tdocument.getElementById(\"content\").appendChild(container)\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjs7QUFFTztBQUNQO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxFQUFFOztBQUVGO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvbWVudS5qcz9hYjA4Il0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IGRpc2hlcyA9IFtcblx0e1xuXHRcdG5hbWU6IFwiQnJ1c2NoZXR0YSBhbCBQb21vZG9yb1wiLFxuXHRcdGRlc2NyaXB0aW9uOiBcIkdyaWxsZWQgYnJlYWQsIHJpcGUgdG9tYXRvZXMsIGdhcmxpYywgZnJlc2ggYmFzaWwsIG9saXZlIG9pbFwiLFxuXHRcdHByaWNlOiBcIiQ4XCIsXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIk1hcmdoZXJpdGEgUGl6emFcIixcblx0XHRkZXNjcmlwdGlvbjogXCJTYW4gTWFyemFubyB0b21hdG9lcywgZnJlc2ggbW96emFyZWxsYSwgYmFzaWxcIixcblx0XHRwcmljZTogXCIkMTRcIixcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiU3BhZ2hldHRpIENhcmJvbmFyYVwiLFxuXHRcdGRlc2NyaXB0aW9uOiBcIkd1YW5jaWFsZSwgZWdnLCBwZWNvcmlubyByb21hbm8sIGJsYWNrIHBlcHBlclwiLFxuXHRcdHByaWNlOiBcIiQxNlwiLFxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCJMYXNhZ25hIGFsbGEgQm9sb2duZXNlXCIsXG5cdFx0ZGVzY3JpcHRpb246IFwiTGF5ZXJlZCBwYXN0YSwgc2xvdy1jb29rZWQgYmVlZiByYWfDuiwgYsOpY2hhbWVsXCIsXG5cdFx0cHJpY2U6IFwiJDE4XCIsXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIlRpcmFtaXN1XCIsXG5cdFx0ZGVzY3JpcHRpb246IFwiRXNwcmVzc28tc29ha2VkIGxhZHlmaW5nZXJzLCBtYXNjYXJwb25lIGNyZWFtLCBjb2NvYVwiLFxuXHRcdHByaWNlOiBcIiQ5XCIsXG5cdH0sXG5dXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXJNZW51KCkge1xuXHRjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG5cdGNvbnRhaW5lci5jbGFzc0xpc3QuYWRkKFwibWVudVwiKVxuXG5cdGRpc2hlcy5mb3JFYWNoKChkaXNoKSA9PiB7XG5cdFx0Y29uc3QgaXRlbSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcblx0XHRpdGVtLmNsYXNzTGlzdC5hZGQoXCJkaXNoXCIpXG5cblx0XHRjb25zdCBuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgzXCIpXG5cdFx0bmFtZS50ZXh0Q29udGVudCA9IGRpc2gubmFtZVxuXG5cdFx0Y29uc3QgZGVzY3JpcHRpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKVxuXHRcdGRlc2NyaXB0aW9uLnRleHRDb250ZW50ID0gZGlzaC5kZXNjcmlwdGlvblxuXG5cdFx0Y29uc3QgcHJpY2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKVxuXHRcdHByaWNlLnRleHRDb250ZW50ID0gZGlzaC5wcmljZVxuXG5cdFx0aXRlbS5hcHBlbmQobmFtZSwgZGVzY3JpcHRpb24sIHByaWNlKVxuXHRcdGNvbnRhaW5lci5hcHBlbmRDaGlsZChpdGVtKVxuXHR9KVxuXG5cdGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiY29udGVudFwiKS5hcHBlbmRDaGlsZChjb250YWluZXIpXG59XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ },

/***/ "./src/hero.jpg"
/*!**********************!*\
  !*** ./src/hero.jpg ***!
  \**********************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "a3d7ef654dd0bfa7749d.jpg";

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		const document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;