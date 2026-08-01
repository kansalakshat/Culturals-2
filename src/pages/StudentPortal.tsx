import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { auth } from '../services/auth';

export const StudentPortal = () => {
  const [equipment, setEquipment] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [issueForm, setIssueForm] = useState({ equipmentId: '', description: '', severity: 'medium' });
  const navigate = useNavigate();
  const user = auth.getUser();

  const loadData = async () => {
    const [equipmentData, bookingsData] = await Promise.all([api.getEquipment(), api.getBookings()]);
    setEquipment(equipmentData);
    setBookings(bookingsData);
  };

  useEffect(() => {
    loadData().catch(() => setMessage('Unable to load student portal data'));
  }, []);

  const handleLogout = () => {
    auth.logout();
    navigate('/auth');
  };

  const handleRequestSlot = async (slotId: number) => {
    setLoading(true);
    try {
      await api.requestBooking(slotId);
      setMessage('Slot request submitted to admin.');
      await loadData();
    } catch (err: any) {
      setMessage(err.message || 'Could not request slot');
    } finally {
      setLoading(false);
    }
  };

  const handleReportIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createIssue({
        equipmentId: Number(issueForm.equipmentId),
        description: issueForm.description,
        severity: issueForm.severity,
      });
      setMessage('Issue reported successfully.');
      setIssueForm({ equipmentId: '', description: '', severity: 'medium' });
      await loadData();
    } catch (err: any) {
      setMessage(err.message || 'Could not report issue');
    } finally {
      setLoading(false);
    }
  };

  const availableSlots = useMemo(
    () => bookings.filter((slot) => slot.requestStatus === 'open'),
    [bookings]
  );

  const myBookings = useMemo(
    () => bookings.filter((slot) => slot.studentRollNumber === user?.rollNumber),
    [bookings, user]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-24 text-ink">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="display text-4xl">Student Equipment Portal</h1>
          <p className="text-ink/70 mt-2">Browse equipment availability, request slots, and submit equipment issues.</p>
          {user ? <div className="mt-4 text-sm text-ink/70">Signed in as <strong>{user.rollNumber}</strong></div> : null}
        </div>
        <button className="btn-maroon w-full max-w-[180px] py-3 md:w-auto" onClick={handleLogout}>Logout</button>
      </div>

      {message ? <div className="mb-6 rounded-2xl border border-maroon/20 bg-maroon/10 p-4 text-maroon">{message}</div> : null}

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <section className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Equipment Catalog</h2>
            <div className="space-y-4">
              {equipment.map((item) => (
                <div key={item.id} className="rounded-3xl border border-ink/10 bg-green/5 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-sm text-ink/70">{item.category}</div>
                      {item.description ? <p className="mt-2 text-sm text-ink/70">{item.description}</p> : null}
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">Qty: {item.quantity}</span>
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">{item.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Request a Booking Slot</h2>
            <div className="space-y-4">
              {availableSlots.map((slot) => (
                <div key={slot.id} className="rounded-3xl border border-ink/10 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="font-semibold">{slot.equipmentName || 'Equipment slot'}</div>
                      <div className="text-sm text-ink/70">{slot.slotDate} · {slot.startTime} - {slot.endTime}</div>
                    </div>
                    <button
                      onClick={() => handleRequestSlot(slot.id)}
                      disabled={loading}
                      className="rounded-full bg-maroon px-4 py-2 text-sm text-cream hover:bg-maroon/90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Request slot
                    </button>
                  </div>
                </div>
              ))}
              {availableSlots.length === 0 ? <div className="text-sm text-ink/70">No open slots are available right now.</div> : null}
            </div>
          </section>

          <section className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">My bookings</h2>
            <div className="space-y-4">
              {myBookings.map((slot) => (
                <div key={slot.id} className="rounded-3xl border border-ink/10 p-4">
                  <div className="font-semibold">{slot.equipmentName || 'Equipment slot'}</div>
                  <div className="text-sm text-ink/70">{slot.slotDate} · {slot.startTime} - {slot.endTime}</div>
                  <div className="text-sm text-ink/70">Status: {slot.requestStatus}</div>
                </div>
              ))}
              {myBookings.length === 0 ? <div className="text-sm text-ink/70">You have no current bookings.</div> : null}
            </div>
          </section>
        </div>

        <section className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Report an issue</h2>
          <form onSubmit={handleReportIssue} className="grid gap-4">
            <select
              className="rounded-2xl border border-ink/20 p-3"
              value={issueForm.equipmentId}
              onChange={(e) => setIssueForm({ ...issueForm, equipmentId: e.target.value })}
              required
            >
              <option value="">Select equipment</option>
              {equipment.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
            <textarea
              className="rounded-2xl border border-ink/20 p-3"
              placeholder="Describe the problem"
              value={issueForm.description}
              onChange={(e) => setIssueForm({ ...issueForm, description: e.target.value })}
              rows={5}
              required
            />
            <select
              className="rounded-2xl border border-ink/20 p-3"
              value={issueForm.severity}
              onChange={(e) => setIssueForm({ ...issueForm, severity: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button className="btn-maroon py-3" type="submit" disabled={loading}>{loading ? 'Reporting…' : 'Report issue'}</button>
          </form>
        </section>
      </div>
    </div>
  );
};
