import './App.css';
import { useState } from 'react';

function App() {
  // Remember the current page
  const [page, setPage] = useState('login');

  // Store user information
  const [email, setEmail] = useState('');

  // Store complaints
  const [complaints, setComplaints] = useState([]);

  // Store the complaint selected for details
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Login function
  function handleLogin(event) {
    event.preventDefault();

    const userEmail = event.target.email.value;
    setEmail(userEmail);

    alert('Login successful!');
    setPage('complaint');
  }

  // Registration function
  function handleRegister(event) {
    event.preventDefault();

    alert('Registration successful!');
    setPage('login');
  }

  // Submit complaint function
  function handleComplaint(event) {
    event.preventDefault();

    const form = event.target;

    const newComplaint = {
      subject: form.subject.value,
      category: form.category.value,
      description: form.description.value,
      status: 'Pending'
    };

    setComplaints([...complaints, newComplaint]);

    alert('Complaint submitted successfully!');

    form.reset();
    setPage('myTickets');
  }

  return (
    <div className="app">

      <h1>ResolveIT</h1>
      <p>Complaint Management System</p>

      {/* LOGIN PAGE */}
      {page === 'login' ? (

        <div>
          <h2>Login to Your Account</h2>

          <form onSubmit={handleLogin}>
            <input
              name="email"
              type="email"
              placeholder="Enter your Email"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Enter your Password"
              required
            />

            <button type="submit">Login</button>
          </form>

          <p>Don't have an account?</p>

          <button onClick={() => setPage('register')}>
            Register
          </button>
        </div>

      ) : page === 'register' ? (

        /* REGISTRATION PAGE */
        <div>
          <h2>Create Your Account</h2>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Enter your Name"
              required
            />

            <input
              type="email"
              placeholder="Enter your Email"
              required
            />

            <input
              type="password"
              placeholder="Create Password"
              required
            />

            <button type="submit">Register</button>
          </form>

          <p>Already have an account?</p>

          <button onClick={() => setPage('login')}>
            Back to Login
          </button>
        </div>

      ) : page === 'complaint' ? (

        /* SUBMIT COMPLAINT PAGE */
        <div>
          <h2>Submit a Complaint</h2>

          <form onSubmit={handleComplaint}>
            <input
              name="subject"
              type="text"
              placeholder="Enter Complaint Subject"
              required
            />

            <select name="category" required>
              <option value="">Select Category</option>
              <option>Technical Issue</option>
              <option>Payment Issue</option>
              <option>Service Issue</option>
              <option>Other</option>
            </select>

            <textarea
              name="description"
              placeholder="Describe your complaint"
              rows="5"
              required
            />

            <button type="submit">
              Submit Complaint
            </button>
          </form>

          <button onClick={() => setPage('myTickets')}>
            My Tickets
          </button>

          <button onClick={() => setPage('login')}>
            Back to Login
          </button>
        </div>

      ) : page === 'myTickets' ? (

        /* MY TICKETS PAGE */
        <div>
          <h2>My Tickets</h2>

          <p>{email}</p>

          {complaints.length === 0 ? (
            <p>No complaints submitted yet.</p>
          ) : (
            complaints.map((complaint, index) => (
              <div className="ticket" key={index}>
                <h3>{complaint.subject}</h3>

                <p>Category: {complaint.category}</p>

                <p>Status: {complaint.status}</p>

                <button
                  onClick={() => {
                    setSelectedComplaint(complaint);
                    setPage('ticketDetails');
                  }}
                >
                  View Details
                </button>
              </div>
            ))
          )}

          <button onClick={() => setPage('complaint')}>
            Submit Another Complaint
          </button>

          <button onClick={() => setPage('login')}>
            Back to Login
          </button>

          <button onClick={() => setPage('admin')}>
            Admin Dashboard
          </button>
        </div>

      ) : page === 'ticketDetails' ? (

        /* TICKET DETAILS PAGE */
        <div>
          <h2>Ticket Details</h2>

          {selectedComplaint && (
            <div className="ticket">
              <h3>{selectedComplaint.subject}</h3>

              <p>
                Category: {selectedComplaint.category}
              </p>

              <p>
                Description: {selectedComplaint.description}
              </p>

              <p>
                Status: {selectedComplaint.status}
              </p>
            </div>
          )}

          <button onClick={() => setPage('myTickets')}>
            Back to My Tickets
          </button>
        </div>

      ) : (

        /* ADMIN DASHBOARD PAGE */
        <div>
          <h2>Admin Dashboard</h2>

          <h3>Welcome, Admin!</h3>

          <p>Total Complaints: {complaints.length}</p>

          <p>Pending Complaints: {complaints.length}</p>

          <p>Resolved Complaints: 0</p>

          <h3>Recent Complaints</h3>

          {complaints.length === 0 ? (
            <p>No complaints available.</p>
          ) : (
            complaints.map((complaint, index) => (
              <div className="ticket" key={index}>
                <h3>{complaint.subject}</h3>
                <p>Category: {complaint.category}</p>
                <p>Status: {complaint.status}</p>
              </div>
            ))
          )}

          <button onClick={() => setPage('myTickets')}>
            Back to My Tickets
          </button>
        </div>
      )}

    </div>
  );
}

export default App;