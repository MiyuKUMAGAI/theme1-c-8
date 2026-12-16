const sendButton = document.getElementById("send-button");
const locateInput = document.getElementById("locate-input");
const brokenList = document.getElementById("broken-list");

if (sendButton && locateInput && brokenList) {
	sendButton.addEventListener("click", () => {
		if (locateInput.value.trim() === "") {
			return;
		}

		const listItem = document.createElement("li");
		listItem.textContent = locateInput.value;
		brokenList.appendChild(listItem);
		locateInput.value = "";
	});
}
