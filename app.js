const sendButton = document.getElementById("send-button");
const locateInput = document.getElementById("locate-input");
const machineNumber = document.getElementById("machine-number");
const machineType = document.getElementById("machine-type");
const issueDetails = document.getElementById("issue-details");
const brokenList = document.getElementById("broken-list");
const sendCompleteDialog = document.getElementById("send-complete-dialog");
const storageKey = "brokenReports";

function getReportValues(report) {
	return [
		report?.room ?? "",
		report?.machineNumber ?? "",
		report?.machineType ?? "",
		report?.issueDetails ?? "",
	];
}

function loadReports() {
	try {
		const storedReports = localStorage.getItem(storageKey);
		const reports = storedReports === null ? [] : JSON.parse(storedReports);
		return Array.isArray(reports) ? reports : [];
	} catch {
		return [];
	}
}

function renderReports(reports) {
	if (!brokenList) {
		return;
	}

	brokenList.replaceChildren();
	const displayedReports = new Set();
	for (const report of reports) {
		if (!report || typeof report !== "object" || Array.isArray(report)) {
			continue;
		}

		const reportValues = getReportValues(report);
		const reportKey = JSON.stringify(reportValues);
		if (displayedReports.has(reportKey)) {
			continue;
		}
		displayedReports.add(reportKey);

		const tableRow = document.createElement("tr");
		for (const value of reportValues) {
			const cell = document.createElement("td");
			cell.textContent = value;
			tableRow.appendChild(cell);
		}
		brokenList.appendChild(tableRow);
	}
}

renderReports(loadReports());

if (sendButton && locateInput && brokenList) {
	sendButton.addEventListener("click", () => {
		if (locateInput.value.trim() === "") {
			return;
		}

		const report = {
			room: locateInput.value,
			machineNumber: machineNumber ? machineNumber.value : "",
			machineType: machineType ? machineType.value : "",
			issueDetails: issueDetails ? issueDetails.value : "",
		};

		try {
			const storedReports = localStorage.getItem(storageKey);
			const reports = storedReports === null ? [] : JSON.parse(storedReports);
			if (!Array.isArray(reports)) {
				return;
			}

			const reportKey = JSON.stringify(getReportValues(report));
			const alreadySaved = reports.some(
				(savedReport) => JSON.stringify(getReportValues(savedReport)) === reportKey,
			);
			if (!alreadySaved) {
				reports.push(report);
			}
			localStorage.setItem(storageKey, JSON.stringify(reports));
			renderReports(reports);
		} catch {
			return;
		}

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
