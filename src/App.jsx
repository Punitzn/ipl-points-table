import { useState, useEffect } from "react";

function App() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://my-json-server.typicode.com/FreSauce/json-ipl/data")
      .then((res) => res.json())
      .then((data) => {
        const sorted = [...data].sort((a, b) => a.NRR - b.NRR);
        setTeams(sorted);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch data.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      <h1>IPL Season 2022 Points</h1>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #000" }}>
            <th style={th}>No</th>
            <th style={th}>Team</th>
            <th style={th}>Matches</th>
            <th style={th}>Won</th>
            <th style={th}>Lost</th>
            <th style={th}>Tied</th>
            <th style={th}>NRR</th>
            <th style={th}>Points</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={td}>{team.No}</td>
              <td style={td}>{team.Team}</td>
              <td style={td}>{team.Matches}</td>
              <td style={td}>{team.Won}</td>
              <td style={td}>{team.Lost}</td>
              <td style={td}>{team.Tied}</td>
              <td style={td}>{team.NRR}</td>
              <td style={td}>{team.Points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = { textAlign: "left", padding: "10px 12px", fontWeight: "bold" };
const td = { padding: "10px 12px" };

export default App;