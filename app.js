const sendButton = document.getElementById("send-button");
const locateInput = document.getElementById("locate-input");
const machineType = document.getElementById("machine-type");
const issueDetails = document.getElementById("issue-details");
const brokenList = document.getElementById("broken-list");
const sendButtonLabel = sendButton ? sendButton.textContent : "";

if (sendButton && locateInput && brokenList) {
	sendButton.addEventListener("click", () => {
		if (locateInput.value.trim() === "" || sendButton.disabled) {
			return;
		}

		const tableRow = document.createElement("tr");
		const reportValues = [
			locateInput.value,
			machineType ? machineType.value : "",
			issueDetails ? issueDetails.value : "",
		];
		for (const value of reportValues) {
			const cell = document.createElement("td");
			cell.textContent = value;
			tableRow.appendChild(cell);
		}
		brokenList.appendChild(tableRow);
		locateInput.value = "";
		if (machineType) {
			machineType.selectedIndex = 0;
		}
		if (issueDetails) {
			issueDetails.value = "";
		}
		sendButton.disabled = true;
		sendButton.textContent = "送信しました";
		setTimeout(() => {
			sendButton.disabled = false;
			sendButton.textContent = sendButtonLabel;
		}, 2000);
	});
}
