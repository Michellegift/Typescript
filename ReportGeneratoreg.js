function generateReport(employee) {
    if ({ data: data, : .type === "sales" }) {
        console.log("Sales Report for ".concat(employee.name, ": Total Sales = ").concat(data.totalSales));
    }
    else if (data.type === "marketing") {
        console.log("Marketing Report for ".concat(employee.name, ": Campaign Name = ").concat(data.campaignName));
    }
    else {
        console.log("Unknown report type");
    }
    return "Report generated successfully";
}
