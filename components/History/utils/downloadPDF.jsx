import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import axios from "axios";
import logo from "../../../src/assets/bank.png"

export const downloadPDF = async () => {
    const doc = new jsPDF();
    const token = localStorage.getItem("token");

    try {
        const userRes = await axios.get("http://localhost:8001/api/auth/me", {
            headers: { Authorization: `Bearer ${token}` }
        });

        const { data } = await axios.get("http://localhost:8001/api/transactions", {
            headers: { Authorization: `Bearer ${token}` }
        });

        const userName = userRes.data.name;

        const totalDeposit = data
            .filter(t => t.type === "deposit")
            .reduce((sum, t) => sum + t.amount, 0);

        const totalSent = data
            .filter(t => t.type === "send")
            .reduce((sum, t) => sum + t.amount, 0);

        doc.addImage(logo, "PNG", 14, 10, 30, 15);

        doc.setFontSize(18);
        doc.text("NexusBank", 50, 18);

        doc.setFontSize(10);
        doc.text(`User: ${userName}`, 14, 30);
        doc.text(`Date: ${new Date().toLocaleString()}`, 14, 36);

        doc.text(`Total Deposit: ₹${totalDeposit}`, 14, 50);
        doc.text(`Total Sent: ₹${totalSent}`, 14, 58);

        const tableData = data.map((t) => [
            t.type || "-",
            `₹${Number(t.amount) ?? 0}`,
            t.sender?.name || "Self",
            t.recipient?.name || "-",
            t.date ? new Date(t.date).toLocaleString() :"-",
            t.status || "-"
        ]);

        autoTable(doc, {
            startY: 65,
            head: [["Type", "Amount", "Sender", "Recipient", "Date", "Status"]],
            body: tableData,
        });

        doc.save("Transaction_History.pdf");

    } catch (error) {
        console.error(error);
    }
};