import { useEffect, useState } from "react";
import "../styles/form.css";

function TiffinForm({ addEntry, editEntry, updateEntry, cancelEdit }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("night");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (editEntry) {
      setDate(editEntry.date);
      setTime(editEntry.time);
      setQty(editEntry.qty);
    }
  }, [editEntry]);

  const handleSubmit = () => {
    if (!date || qty < 1) return;

    // ✅ FINAL DATE RULE:
    // past + today allow, future block
    const todayStr = new Date().toISOString().split("T")[0];

    if (date > todayStr) {
      alert("Future date allow nahi hai");
      return;
    }

    if (editEntry) {
      updateEntry({
        ...editEntry,
        date,
        time,
        qty: Number(qty),
      });
    } else {
      addEntry({
        id: Date.now(),
        date,
        time,
        qty: Number(qty),
      });
    }

    setDate("");
    setQty(1);
  };

  return (
    <div className="form-card">
      <h2>{editEntry ? "Edit Tiffin" : "Add Tiffin"}</h2>

      <div className="form-row">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="morning">Morning</option>
          <option value="night">Night</option>
        </select>

        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {editEntry ? "Update" : "Add"}
        </button>

        {editEntry && (
          <button className="cancel-btn" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}

export default TiffinForm;
