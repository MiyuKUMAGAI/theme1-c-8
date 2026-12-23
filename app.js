const sendButton = document.getElementById("send-button");
const locateInput = document.getElementById("locate-input");
const machineNumber = document.getElementById("machine-number");
const machineType = document.getElementById("machine-type");
const issueDetails = document.getElementById("issue-details");
const brokenList = document.getElementById("broken-list");
const sendCompleteDialog = document.getElementById("send-complete-dialog");

if (sendButton && locateInput && brokenList) {
	sendButton.addEventListener("click", () => {
		if (locateInput.value.trim() === "") {
			return;
		}

		const tableRow = document.createElement("tr");
		const reportValues = [
			locateInput.value,
			machineNumber ? machineNumber.value : "",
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
		if (machineNumber) {
			machineNumber.value = "";
		}
		if (machineType) {
			machineType.selectedIndex = 0;
		}
		if (issueDetails) {
			issueDetails.value = "";
		}
		if (sendCompleteDialog && typeof sendCompleteDialog.showModal === "function" && !sendCompleteDialog.open) {
			sendCompleteDialog.showModal();
		}
	});
}
