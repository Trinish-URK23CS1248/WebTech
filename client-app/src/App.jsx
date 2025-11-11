import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { useState, useEffect } from "react";
import Register from "./Register";
import Login from "./Login";

function Dashboard() {
  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState(null);

  // form fields
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [temperatureC, setTemp] = useState("");
  const [humidity, setHumidity] = useState("");
  const [windSpeedKph, setWind] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => { loadReports(); }, []);

  const loadReports = () => {
    axios.get("http://localhost:7000/api/reports/viewAll")
      .then(res => setReports(res.data))
      .catch(err => console.error(err));
  };

  const addReport = (e) => {
    e.preventDefault();
    axios.post("http://localhost:7000/api/reports/addNew", {
      city, country, date, temperatureC, humidity, windSpeedKph, description
    }).then(res => {
      setMessage(res.data.status);
      // clear form
      setCity(""); setCountry(""); setDate(""); setTemp(""); setHumidity(""); setWind(""); setDescription("");
      loadReports();
    }).catch(err => setMessage(err.response?.data?.status || err.message));
  };

  const deleteReport = (id) => {
    axios.post("http://localhost:7000/api/reports/delete", { id })
      .then(res => { setMessage(res.data.status); loadReports(); })
      .catch(err => console.error(err));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="container p-3 mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>World Weather Report</h1>
        <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
      </div>

      <div className="card p-3">
        <form onSubmit={addReport} className="mb-3">
          <div className="row">
            <div className="col">
              <input placeholder="City" value={city} onChange={e=>setCity(e.target.value)} className="form-control" required/>
            </div>
            <div className="col">
              <input placeholder="Country" value={country} onChange={e=>setCountry(e.target.value)} className="form-control" required/>
            </div>
            <div className="col">
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="form-control" required/>
            </div>
          </div>

          <div className="row mt-2">
            <div className="col">
              <input placeholder="Temperature (°C)" value={temperatureC} onChange={e=>setTemp(e.target.value)} className="form-control" required/>
            </div>
            <div className="col">
              <input placeholder="Humidity (%)" value={humidity} onChange={e=>setHumidity(e.target.value)} className="form-control"/>
            </div>
            <div className="col">
              <input placeholder="Wind (kph)" value={windSpeedKph} onChange={e=>setWind(e.target.value)} className="form-control"/>
            </div>
          </div>

          <div className="mt-2">
            <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} className="form-control"/>
          </div>
          <button className="btn btn-primary mt-3">Add Report</button>
        </form>

        {message && <div className="alert alert-info">{message}</div>}

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>#</th><th>City</th><th>Country</th><th>Date</th>
              <th>Temp (°C)</th><th>Humidity</th><th>Wind</th><th>Description</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.length === 0 ? (
              <tr><td colSpan="9" className="text-center">No reports yet</td></tr>
            ) : reports.map((r, i) => (
              <tr key={r._id}>
                <td>{i+1}</td>
                <td>{r.city}</td>
                <td>{r.country}</td>
                <td>{new Date(r.date).toLocaleDateString()}</td>
                <td>{r.temperatureC}</td>
                <td>{r.humidity}</td>
                <td>{r.windSpeedKph}</td>
                <td>{r.description}</td>
                <td><button className="btn btn-danger btn-sm" onClick={()=>deleteReport(r._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  if (!loggedIn) {
    return showRegister
      ? <Register onSwitch={() => setShowRegister(false)} />
      : <Login onLogin={() => setLoggedIn(true)} onSwitch={() => setShowRegister(true)} />;
  }

  return <Dashboard />;
}

export default App;