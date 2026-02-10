import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

// --- CSS: SOFT MODERN UI ---
const cssStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  :root {
    --primary: #2563eb;
    --primary-soft: #eff6ff;
    --text-dark: #1e293b;
    --text-gray: #64748b;
    --bg-app: #f1f5f9;
    --white: #ffffff;
    --shadow: 0 10px 30px -10px rgba(0,0,0,0.05);
    --radius: 20px;
  }

  body { margin: 0; font-family: 'Poppins', sans-serif; background-color: var(--bg-app); color: var(--text-dark); }

  .app-container {
    max-width: 1000px;
    margin: 40px auto;
    padding: 0 20px;
    padding-bottom: 50px;
  }

  /* --- HEADER --- */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
  }

  .logo-area h1 { margin: 0; font-size: 24px; font-weight: 700; color: var(--text-dark); }
  .logo-area p { margin: 0; font-size: 14px; color: var(--text-gray); }

  .btn-logout {
    padding: 10px 20px;
    border-radius: 50px;
    border: 2px solid #e2e8f0;
    background: transparent;
    color: var(--text-gray);
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;
  }
  .btn-logout:hover { border-color: #ef4444; color: #ef4444; }

  /* --- NAVIGATION --- */
  .nav-pills {
    display: flex;
    gap: 15px;
    background: var(--white);
    padding: 10px;
    border-radius: 16px;
    box-shadow: var(--shadow);
    margin-bottom: 30px;
    justify-content: center;
  }

  .nav-item {
    padding: 12px 30px;
    border-radius: 12px;
    border: none;
    background: transparent;
    color: var(--text-gray);
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 15px;
  }

  .nav-item:hover { background: var(--primary-soft); color: var(--primary); }
  
  .nav-item.active {
    background: var(--primary);
    color: white;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
  }

  /* --- CONTENT BOXES --- */
  .card-modern {
    background: var(--white);
    border-radius: var(--radius);
    padding: 35px;
    box-shadow: var(--shadow);
    margin-bottom: 25px;
    position: relative;
  }
  
  .section-title { font-size: 20px; font-weight: 700; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }
  
  /* --- LIVE STATUS WIDGET --- */
  .live-widget {
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    color: white;
    text-align: center;
    padding: 40px;
    border-radius: var(--radius);
    margin-bottom: 30px;
    box-shadow: 0 10px 25px rgba(37, 99, 235, 0.25);
  }
  
  .live-label { text-transform: uppercase; font-size: 12px; letter-spacing: 2px; opacity: 0.8; font-weight: 600; }
  .live-token { font-size: 72px; font-weight: 800; line-height: 1; margin: 10px 0; text-shadow: 0 4px 10px rgba(0,0,0,0.1); }
  .live-doc { font-size: 18px; font-weight: 500; background: rgba(255,255,255,0.2); display: inline-block; padding: 5px 15px; border-radius: 20px; }

  /* --- TICKET STYLES --- */
  .ticket-container { text-align: center; padding-bottom: 10px; }
  .token-number { font-size: 64px; font-weight: 800; color: var(--primary); margin: 10px 0; line-height: 1; }
  
  .status-badge { display: inline-block; padding: 6px 15px; border-radius: 20px; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; }
  .status-waiting { background: #fef3c7; color: #b45309; }
  .status-active { background: #dcfce7; color: #166534; }

  /* --- DOCTOR GRID --- */
  .grid-modern { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
  
  .doc-card {
    border: 1px solid #f1f5f9;
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    transition: 0.3s;
    background: #fff;
  }
  .doc-card:hover { border-color: var(--primary); transform: translateY(-5px); }
  
  .doc-icon { font-size: 32px; background: var(--primary-soft); width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border-radius: 50%; margin: 0 auto 15px; }
  .doc-name { font-weight: 700; margin: 0; color: var(--text-dark); }
  .doc-spec { color: var(--text-gray); font-size: 13px; margin-bottom: 15px; display: block; }

  /* --- BUTTONS --- */
  .btn { width: 100%; padding: 12px; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; transition: 0.2s; font-size: 14px; }
  .btn-primary { background: var(--text-dark); color: white; }
  .btn-primary:hover { background: black; }
  
  .btn-outline { background: transparent; border: 2px solid var(--primary); color: var(--primary); }
  .btn-outline:hover { background: var(--primary); color: white; }

  /* SMALL RED CANCEL BUTTON FOR HISTORY */
  .btn-cancel-small {
      background: #fee2e2; color: #ef4444; border: 1px solid #fca5a5;
      padding: 5px 15px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 12px;
  }
  .btn-cancel-small:hover { background: #fecaca; }

  /* --- FORMS --- */
  .ai-box { background: #f8fafc; padding: 20px; border-radius: 16px; border: 1px dashed #cbd5e1; margin-bottom: 25px; }
  .input-field { width: 100%; padding: 15px; border: 1px solid #e2e8f0; border-radius: 12px; background: white; font-family: inherit; font-size: 15px; outline: none; transition: 0.2s; box-sizing: border-box; }
  .input-field:focus { border-color: var(--primary); box-shadow: 0 0 0 4px var(--primary-soft); }

  @media (max-width: 600px) {
    .nav-pills { flex-wrap: wrap; }
    .nav-item { flex: 1 1 40%; text-align: center; }
  }
`;

const PatientDashboard = ({ user, onLogout }) => {
    const [view, setView] = useState('status'); 
    const [doctors, setDoctors] = useState([]);
    const [status, setStatus] = useState(null);
    const [liveToken, setLiveToken] = useState('-');
    const [history, setHistory] = useState([]);
    
    // Booking States
    const [selectedDoc, setSelectedDoc] = useState('');
    const [symptom, setSymptom] = useState('');
    const [aiSuggestion, setAiSuggestion] = useState(null);

    const getDocId = (doc) => doc ? (doc.id || doc.doctorId || doc.userId) : null;

    // --- DATA FETCHING ---
    const refreshData = useCallback(async () => {
        if (!user || !user.username) return;

        try {
            // 1. Get Doctors
            const docs = await axios.get("http://localhost:8080/api/queue/doctors");
            setDoctors(docs.data);

            // 2. Get Live Token
            const live = await axios.get("http://localhost:8080/api/queue/current-serving");
            setLiveToken(live.data ? (live.data.token || live.data) : '-');

            // 3. Get My Status (Active Ticket)
            try {
                const myStatus = await axios.get(`http://localhost:8080/api/queue/patient/status/${user.username}`);
                if (myStatus.data && myStatus.data.tokenNumber && !['COMPLETED', 'CANCELLED'].includes(myStatus.data.status?.toUpperCase())) {
                    setStatus(myStatus.data);
                } else {
                    setStatus(null);
                }
            } catch (err) {
                setStatus(null);
            }

            // 4. Get History
            const hist = await axios.get(`http://localhost:8080/api/queue/history/${user.username}`);
            setHistory(hist.data);

        } catch (e) {
            console.error("❌ Error fetching dashboard data:", e);
        }
    }, [user.username]);

    useEffect(() => {
        refreshData();
        const interval = setInterval(refreshData, 3000);
        return () => clearInterval(interval);
    }, [refreshData]);

    // --- ACTIONS ---
    const handleBook = async (e) => {
        e.preventDefault();
        if(!selectedDoc) return toast.warning("Select a doctor");

        try {
            const payload = { patientName: user.username, doctorId: Number(selectedDoc) };
            console.log("📤 Booking...", payload);
            
            const res = await axios.post("http://localhost:8080/api/queue/book", payload);
            
            toast.success(`✅ ${res.data} \n 📧 Check your email for details!`, {
                autoClose: 5000, 
                style: { whiteSpace: 'pre-line' } 
            });
            
            setView('status'); 
            setTimeout(refreshData, 200); 
        } catch (e) {
            console.error("Booking Error:", e);
            toast.error("Booking Failed: " + (e.response?.data || "Unknown Error"));
        }
    };

    // ✅ UPDATED CANCEL FUNCTION: Accepts ID to cancel ANY appointment
    const handleCancel = async (idToCancel) => {
        if(!window.confirm("Are you sure you want to cancel this appointment?")) return;

        // Use the passed ID, or fall back to the main status ID
        const appointmentId = idToCancel || status?.id || status?._id;

        if (!appointmentId) {
            toast.error("Error: Ticket ID missing.");
            return;
        }

        try {
            await axios.put(`http://localhost:8080/api/queue/cancel/${appointmentId}`);
            toast.info("🚫 Ticket Cancelled");
            setStatus(null); // Clear main status
            refreshData();   // Refresh history list
        } catch (e) {
            toast.error("Cancellation Failed");
        }
    };

    const handleAI = async () => {
        if(!symptom) return;
        try {
            const res = await axios.post("http://localhost:8080/api/ai/predict", { symptom });
            const spec = res.data.specialization || (res.data[0] ? res.data[0].specialization : "General");
            setAiSuggestion(spec);
            const match = doctors.find(d => d.specialization?.toLowerCase() === spec.toLowerCase());
            if(match) { 
                setSelectedDoc(match.id || match.doctorId);
                toast.success(`AI Recommended: Dr. ${match.name}`);
            }
        } catch(e) { toast.error("AI Service Error"); }
    };

    // --- RENDER CONTENT ---
    const renderContent = () => {
        if (view === 'status') return (
            <div className="content-wrapper">
                <div className="live-widget">
                    <div className="live-label">HOSPITAL LIVE QUEUE</div>
                    <div className="live-token">#{liveToken}</div>
                    <div className="live-doc">{liveToken && typeof liveToken === 'object' ? `Serving: Dr. ${liveToken.doctor}` : 'Waiting for updates...'}</div>
                </div>

                <div className="card-modern">
                    <div className="section-title"><span>🎫</span> Your Ticket</div>
                    {status ? (
                        <div className="ticket-container">
                            <span className={`status-badge ${status.status === 'WAITING' ? 'status-waiting' : 'status-active'}`}>
                                {status.status}
                            </span>
                            <div className="token-number">#{status.tokenNumber}</div>
                            <p style={{color:'#64748b', fontWeight:'500'}}>Assigned to <strong style={{color:'#1e293b'}}>Dr. {status.doctor?.name}</strong></p>
                            
                            {/* CANCEL BUTTON FOR MAIN TICKET */}
                            <button 
                                onClick={() => handleCancel(status.id)}
                                style={{
                                    display: 'block', width: '100%', marginTop: '25px',
                                    backgroundColor: '#fee2e2', color: '#dc2626',
                                    padding: '15px', borderRadius: '12px',
                                    border: '2px solid #fca5a5', fontWeight: '700',
                                    cursor: 'pointer', fontSize: '16px'
                                }}
                            >
                                🚫 Cancel Appointment
                            </button>
                        </div>
                    ) : (
                        <div style={{textAlign:'center', padding:'20px'}}>
                            <p style={{color:'#94a3b8'}}>No active appointments.</p>
                            <button className="btn btn-primary" style={{width:'auto', padding:'10px 30px'}} onClick={()=>setView('book')}>Book Now</button>
                        </div>
                    )}
                </div>
            </div>
        );

        if (view === 'book') return (
            <div className="content-wrapper card-modern">
                <div className="section-title"><span>📅</span> New Appointment</div>
                
                <div className="ai-box">
                    <h4 style={{margin:'0 0 10px 0', color:'#3b82f6'}}>Need any help ?..</h4>
                    <div style={{display:'flex', gap:'10px'}}>
                        <input className="input-field" style={{marginBottom:0}} placeholder="Describe symptoms (e.g. fever)..." value={symptom} onChange={e=>setSymptom(e.target.value)} />
                        <button className="btn btn-primary" style={{width:'100px'}} onClick={handleAI}>Find</button>
                    </div>
                    {aiSuggestion && <p style={{marginTop:'10px', color:'#10b981', fontWeight:'600', fontSize:'14px'}}>✨ Recommendation: {aiSuggestion}</p>}
                </div>

                <form onSubmit={handleBook}>
                    <label style={{display:'block', marginBottom:'8px', fontWeight:'600', color:'#475569'}}>Select Doctor</label>
                    <select className="input-field" value={selectedDoc} onChange={e=>setSelectedDoc(e.target.value)} style={{marginBottom:'20px'}}>
                        <option value="">-- Choose from List --</option>
                        {doctors.map(d => <option key={getDocId(d)} value={getDocId(d)}>Dr. {d.name} ({d.specialization})</option>)}
                    </select>
                    <button className="btn btn-primary" type="submit">Confirm Booking</button>
                </form>

                <div style={{marginTop:'30px'}}>
                    <h4 style={{marginBottom:'15px'}}>Available Doctors</h4>
                    <div className="grid-modern">
                        {doctors.map(d => (
                            <div key={getDocId(d)} className="doc-card">
                                <div className="doc-icon">👨‍⚕️</div>
                                <h4 className="doc-name">{d.name}</h4>
                                <span className="doc-spec">{d.specialization}</span>
                                <button className="btn btn-outline" onClick={()=>setSelectedDoc(getDocId(d))}>Select</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );

        if (view === 'history') return (
            <div className="content-wrapper card-modern">
                <div className="section-title"><span>📜</span> Medical Records</div>
                {history.length === 0 ? <p style={{textAlign:'center', color:'#94a3b8'}}>No records found.</p> : (
                    <table style={{width:'100%', borderCollapse:'collapse'}}>
                        <thead>
                            <tr style={{textAlign:'left', color:'#94a3b8', borderBottom:'2px solid #f1f5f9'}}>
                                <th style={{padding:'15px'}}>Date</th>
                                <th>Doctor</th>
                                <th>Token</th>
                                <th>Status</th>
                                {/* ✅ ADDED ACTION COLUMN */}
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map(h => (
                                <tr key={h.id} style={{borderBottom:'1px solid #f1f5f9'}}>
                                    <td style={{padding:'15px'}}>{new Date(h.createdAt).toLocaleDateString()}</td>
                                    <td style={{fontWeight:'600'}}>Dr. {h.doctor?.name}</td>
                                    <td style={{color:'#3b82f6'}}>#{h.tokenNumber}</td>
                                    <td>
                                        <span style={{
                                            background: h.status==='COMPLETED'?'#dcfce7': h.status==='CANCELLED'?'#fee2e2':'#fef3c7', 
                                            color: h.status==='COMPLETED'?'#15803d': h.status==='CANCELLED'?'#b91c1c':'#b45309', 
                                            padding:'4px 10px', borderRadius:'10px', fontSize:'12px', fontWeight:'bold'
                                        }}>
                                            {h.status}
                                        </span>
                                    </td>
                                    {/* ✅ ADDED CANCEL BUTTON FOR EVERY WAITING APPOINTMENT */}
                                    <td>
                                        {h.status === 'WAITING' && (
                                            <button className="btn-cancel-small" onClick={() => handleCancel(h.id)}>
                                                Cancel
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        );
    };

    return (
        <div className="app-container">
            <style>{cssStyles}</style>
            
            <div className="header">
                <div className="logo-area">
                    <h1>Good Morning, {user.name || "Patient"}</h1>
                    <p>Welcome to your health dashboard</p>
                </div>
                
            </div>

            <div className="nav-pills">
                <button className={`nav-item ${view==='status'?'active':''}`} onClick={()=>setView('status')}>Overview</button>
                <button className={`nav-item ${view==='book'?'active':''}`} onClick={()=>setView('book')}>Book Appointment</button>
                <button className={`nav-item ${view==='history'?'active':''}`} onClick={()=>setView('history')}>History</button>
            </div>

            {renderContent()}
        </div>
    );
};

export default PatientDashboard;