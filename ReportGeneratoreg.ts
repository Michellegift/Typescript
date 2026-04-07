interface SalesData {
    type: string,
    employeeName: string,
    totalSales: number
}
interface MarketingData {
    type: string,
    campaignName: string,
}
function generateReport(employee: Employee): string {
    if { data.type === "sales" } {
        console.log(`Sales Report for ${employee.name}: Total Sales = ${data.totalSales}`);
    } else if (data.type === "marketing") {
        console.log(`Marketing Report for ${employee.name}: Campaign Name = ${data.campaignName}`);
    } else {
        console.log("Unknown report type");
    }
    return "Report generated successfully";
}
