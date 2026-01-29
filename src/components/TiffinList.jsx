import "../styles/list.css";

function TiffinList({ entries, onDelete, onEdit }) {
  if (entries.length === 0) {
    return <p style={{ textAlign: "center" }}>No entries yet</p>;
  }

  // 📅 group by date
  const grouped = entries.reduce((acc, e) => {
    acc[e.date] = acc[e.date] || [];
    acc[e.date].push(e);
    return acc;
  }, {});

  return (
    <div className="list-card">
      <h2>Entries</h2>

      {Object.keys(grouped).map((date) => (
        <div key={date}>
          <h3 className="date-heading">{date}</h3>

          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Qty</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {grouped[date].map((e) => (
                <tr key={e.id}>
                  <td>{e.time}</td>
                  <td>{e.qty}</td>
                  <td>
                    <button onClick={() => onEdit(e)}>Edit</button>
                    <button
                      className="delete-btn"
                      onClick={() => onDelete(e.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default TiffinList;
