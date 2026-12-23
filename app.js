const sendButton = document.getElementById("send-button");
const locateInput = document.getElementById("locate-input");
const machineNumber = document.getElementById("machine-number");
const machineType = document.getElementById("machine-type");
const issueDetails = document.getElementById("issue-details");
const brokenList = document.getElementById("broken-list");
const sendCompleteDialog = document.getElementById("send-complete-dialog");
const brokenRowTemplate = document.getElementById("broken-row-template");
const storageKey = "brokenReports";
const reportStatuses = ["pending", "in-progress", "completed"];

function getReportValues(report) {
	return [
		report?.room ?? "",
		report?.machineNumber ?? "",
		report?.machineType ?? "",
		report?.issueDetails ?? "",
	];
}

function getReportKey(report) {
	return JSON.stringify(getReportValues(report));
}

function normalizeReports(reports) {
	return reports.map((report) => {
		if (!report || typeof report !== "object" || Array.isArray(report)) {
			return report;
		}

		return {
			...report,
			status: reportStatuses.includes(report.status) ? report.status : "pending",
		};
	});
}

function loadReports() {
	try {
		const storedReports = localStorage.getItem(storageKey);
		const reports = storedReports === null ? [] : JSON.parse(storedReports);
		return Array.isArray(reports) ? normalizeReports(reports) : [];
	} catch {
		return [];
	}
}

function updateReportStatus(reportKey, status) {
	try {
		const storedReports = localStorage.getItem(storageKey);
		const savedReports = storedReports === null ? [] : JSON.parse(storedReports);
		if (!Array.isArray(savedReports)) {
			return;
		}

		let reportFound = false;
		const reports = normalizeReports(savedReports).map((report) => {
			if (!report || typeof report !== "object" || Array.isArray(report) || getReportKey(report) !== reportKey) {
				return report;
			}

			reportFound = true;
			return { ...report, status };
		});
		if (!reportFound) {
			return;
		}

		localStorage.setItem(storageKey, JSON.stringify(reports));
		renderReports(reports);
	} catch {
		return;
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

		if (report.status === "completed") {
			continue;
		}

		const reportValues = getReportValues(report);
		const reportKey = getReportKey(report);
		if (displayedReports.has(reportKey)) {
			continue;
		}
		displayedReports.add(reportKey);

		if (brokenRowTemplate) {
			const tableRow = brokenRowTemplate.content.firstElementChild.cloneNode(true);
			const status = report.status ?? "pending";
			const statusLabels = {
				pending: "未対応",
				"in-progress": "対応中",
			};
			const statusElement = tableRow.querySelector('[data-field="status"]');
			if (statusElement) {
				statusElement.textContent = statusLabels[status] ?? statusLabels.pending;
				statusElement.dataset.status = status;
				statusElement.classList.add(`report-status--${status}`);
			}

			const fieldValues = [
				["classroom", reportValues[0]],
				["machine-number", reportValues[1]],
				["machine-type", reportValues[2]],
				["issue-details", reportValues[3]],
			];
			for (const [fieldName, value] of fieldValues) {
				const field = tableRow.querySelector(`[data-field="${fieldName}"]`);
				if (field) {
					field.textContent = value;
				}
			}

			const startButton = tableRow.querySelector('[data-action="in-progress"]');
			if (startButton) {
				startButton.textContent = "対応開始";
				startButton.hidden = status !== "pending";
				startButton.classList.add("report-action", "report-action--start");
				startButton.addEventListener("click", () => updateReportStatus(reportKey, "in-progress"));
			}

			const completeButton = tableRow.querySelector('[data-action="complete"]');
			if (completeButton) {
				completeButton.textContent = "対応完了";
				completeButton.hidden = status !== "in-progress";
				completeButton.classList.add("report-action", "report-action--complete");
				completeButton.addEventListener("click", () => updateReportStatus(reportKey, "completed"));
			}
			brokenList.appendChild(tableRow);
		} else {
			const tableRow = document.createElement("tr");
			for (const value of reportValues) {
				const cell = document.createElement("td");
				cell.textContent = value;
				tableRow.appendChild(cell);
			}
			brokenList.appendChild(tableRow);
		}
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
			status: "pending",
		};

		try {
			const storedReports = localStorage.getItem(storageKey);
			const savedReports = storedReports === null ? [] : JSON.parse(storedReports);
			if (!Array.isArray(savedReports)) {
				return;
			}
			const reports = normalizeReports(savedReports);

			const reportKey = getReportKey(report);
			const alreadySaved = reports.some(
				(savedReport) => savedReport && typeof savedReport === "object" && !Array.isArray(savedReport) &&
					getReportKey(savedReport) === reportKey,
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
