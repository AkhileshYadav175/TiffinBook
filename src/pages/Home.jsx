import { useState } from "react";
import jsPDF from "jspdf";
import TiffinForm from "../components/TiffinForm";
import TiffinList from "../components/TiffinList";
import useLocalStorage from "../hooks/useLocalStorage";
import "../styles/Home.css";

function Home() {
  const [entries, setEntries] = useLocalStorage("tiffinEntries", []);
  const [price, setPrice] = useLocalStorage("tiffinPrice", 55);
  const [editEntry, setEditEntry] = useState(null);

  // 🔒 duplicate date + time block
  const addEntry = (entry) => {
    const exists = entries.some(
      (e) => e.date === entry.date && e.time === entry.time
    );

    if (exists) {
      alert("Is date aur time ki entry pehle se hai");
      return;
    }

    setEntries([...entries, entry]);
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const updateEntry = (updated) => {
    setEntries(entries.map((e) => (e.id === updated.id ? updated : e)));
    setEditEntry(null);
  };

  const sortedEntries = [...entries].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  const totalAmount = totalQty * price;

  // 📄 PDF BILL
  const downloadPDF = () => {
    const doc = new jsPDF();
    let y = 10;

    doc.text("Tiffin Bill", 10, y);
    y += 10;

    doc.text(`Total Tiffin: ${totalQty}`, 10, y);
    y += 8;
    doc.text(`Price / Tiffin: ₹${price}`, 10, y);
    y += 8;
    doc.text(`Total Amount: ₹${totalAmount}`, 10, y);
    y += 12;

    sortedEntries.forEach((e) => {
      doc.text(`${e.date} | ${e.time} | Qty: ${e.qty}`, 10, y);
      y += 8;
    });

    doc.save("tiffin-bill.pdf");
  };

  return (
    <div className="home-wrapper">
      <h1>Tiffin Tracker</h1>

      <div className="summary-box">
        <div>
          <h3>Total Tiffin</h3>
          <p>{totalQty}</p>
        </div>

        <div>
          <h3>Price / Tiffin</h3>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>

        <div>
          <h3>Total Amount</h3>
          <p>₹ {totalAmount}</p>
        </div>
      </div>

      <button
        style={{
          marginBottom: "20px",
          padding: "10px 22px",
          background: "linear-gradient(135deg,#9c6b3f,#8b5a2b)",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
        onClick={downloadPDF}
      >
        📄 Download Bill
      </button>

      <TiffinForm
        addEntry={addEntry}
        editEntry={editEntry}
        updateEntry={updateEntry}
        cancelEdit={() => setEditEntry(null)}
      />

      <TiffinList
        entries={sortedEntries}
        onDelete={deleteEntry}
        onEdit={setEditEntry}
      />
    </div>
  );
}

export default Home;
