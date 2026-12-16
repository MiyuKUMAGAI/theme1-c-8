const sendButton = document.getElementById("send-button");
const locateInput = document.getElementById("locate-input");
const machineType = document.getElementById("machine-type");
const issueDetails = document.getElementById("issue-details");
const brokenList = document.getElementById("broken-list");

if (sendButton && locateInput && brokenList) {
	sendButton.addEventListener("click", () => {
		if (locateInput.value.trim() === "") {
			return;
		}

		const listItem = document.createElement("li");
		const itemDetails = [locateInput.value];
		if (machineType && machineType.value) {
			itemDetails.push(machineType.value);
		}
		if (issueDetails && issueDetails.value.trim()) {
			itemDetails.push(issueDetails.value);
		}
		listItem.textContent = itemDetails.join(" - ");
		brokenList.appendChild(listItem);
		locateInput.value = "";
		if (machineType) {
			machineType.selectedIndex = 0;
		}
		if (issueDetails) {
			issueDetails.value = "";
		}
	});
}
