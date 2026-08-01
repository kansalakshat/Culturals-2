import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { auth } from '../services/auth';

const TABS = ['Equipment', 'Slots', 'Issues', 'Settings'] as const;

type AdminTab = (typeof TABS)[number];

export const EquipmentAdmin = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('Equipment');
  const [equipment, setEquipment] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [issues, setIssues] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [equipmentForm, setEquipmentForm] = useState({ name: '', category: '', description: '', quantity: '1', status: 'available' });
  const [slotForm, setSlotForm] = useState({ equipmentId: '', slotDate: '', startTime: '', endTime: '', studentRollNumber: '', notes: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const navigate = useNavigate();
  const user = auth.getUser();

  const loadData = async () => {
    const [equipmentData, bookingsData, issuesData] = await Promise.all([api.getEquipment(), api.getBookings(), api.getIssues()]);
    setEquipment(equipmentData);
    setBookings(bookingsData);
    setIssues(issuesData);
  };

  useEffect(() => {
    loadData().catch(() => setMessage('Unable to load admin data'));
  }, []);

  const handleLogout = () => {
    auth.logout();
    navigate('/auth');
  };

  const handleAddEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createEquipment({ ...equipmentForm, quantity: Number(equipmentForm.quantity) });
      setMessage('Equipment added successfully');
      setEquipmentForm({ name: '', category: '', description: '', quantity: '1', status: 'available' });
      await loadData();
    } catch (err: any) {
      setMessage(err.message || 'Failed to add equipment');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createBooking({
        equipmentId: Number(slotForm.equipmentId),
        slotDate: slotForm.slotDate,
        startTime: slotForm.startTime,
        endTime: slotForm.endTime,
        studentRollNumber: slotForm.studentRollNumber || undefined,
        notes: slotForm.notes,
      });
      setMessage('Slot created successfully');
      setSlotForm({ equipmentId: '', slotDate: '', startTime: '', endTime: '', studentRollNumber: '', notes: '' });
      await loadData();
    } catch (err: any) {
      setMessage(err.message || 'Failed to create slot');
    } finally {
      setLoading(false);
    }
  };

  const handleResolveIssue = async (issueId: number) => {
    setLoading(true);
    try {
      await api.updateIssue(issueId, { status: 'resolved', adminComment: 'Resolved by admin' });
      setMessage('Issue marked resolved');
      await loadData();
    } catch (err: any) {
      setMessage(err.message || 'Could not update issue');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBooking = async (id: number, payload: any, messageText: string) => {
    setLoading(true);
    try {
      await api.updateBooking(id, payload);
      setMessage(messageText);
      await loadData();
    } catch (err: any) {
      setMessage(err.message || 'Could not update booking');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage('New passwords do not match');
      return;
    }
    try {
      await api.changePassword({ currentPassword: passwordForm.currentPassword, newPassword: passwordForm.newPassword });
      setMessage('Password changed successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      setMessage(err.message || 'Failed to change password');
    }
  };

  const equipmentOptions = useMemo(() => equipment.map((item) => ({ id: item.id, name: item.name })), [equipment]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 text-ink">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="display text-4xl">Admin Control Panel</h1>
          <p className="text-ink/70 mt-2">Manage equipment, slots, and review issue reports in one place.</p>
          {user ? <div className="mt-4 text-sm text-ink/70">Signed in as <strong>{user.name}</strong> ({user.rollNumber})</div> : null}
        </div>
        <button className="btn-maroon w-full max-w-[180px] py-3 md:w-auto" onClick={handleLogout}>Logout</button>
      </div>

      {message ? <div className="mb-6 rounded-2xl border border-green/20 bg-green/10 p-4 text-green">{message}</div> : null}

      <div className="mb-8 flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-5 py-2 transition ${activeTab === tab ? 'bg-maroon text-cream' : 'bg-cream text-ink hover:bg-cream/90'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Equipment' && (
        <section className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">Add New Equipment</h2>
              <form onSubmit={handleAddEquipment} className="grid gap-4">
                <input value={equipmentForm.name} onChange={(e) => setEquipmentForm({ ...equipmentForm, name: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="Equipment name" required />
                <input value={equipmentForm.category} onChange={(e) => setEquipmentForm({ ...equipmentForm, category: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="Category" required />
                <textarea value={equipmentForm.description} onChange={(e) => setEquipmentForm({ ...equipmentForm, description: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="Description" rows={4} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={equipmentForm.quantity} onChange={(e) => setEquipmentForm({ ...equipmentForm, quantity: e.target.value })} type="number" min="1" className="rounded-2xl border border-ink/20 p-3" placeholder="Quantity" required />
                  <select value={equipmentForm.status} onChange={(e) => setEquipmentForm({ ...equipmentForm, status: e.target.value })} className="rounded-2xl border border-ink/20 p-3">
                    <option value="available">Available</option>
                    <option value="damaged">Damaged</option>
                    <option value="unavailable">Unavailable</option>
                  </select>
                </div>
                <button disabled={loading} className="btn-maroon py-3 text-sm font-semibold">{loading ? 'Saving...' : 'Add Equipment'}</button>
              </form>
            </div>

            <div className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">Equipment Inventory</h2>
              <div className="grid gap-3">
                {equipment.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-ink/10 bg-green/5 p-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="font-semibold">{item.name}</div>
                        <div className="text-sm text-ink/70">{item.category}</div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">Qty: {item.quantity}</span>
                        <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">{item.status}</span>
                      </div>
                    </div>
                    {item.description ? <p className="mt-3 text-sm text-ink/70">{item.description}</p> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Slots' && (
        <section className="space-y-8">
          <div className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Create Booking Slot</h2>
            <form onSubmit={handleCreateSlot} className="grid gap-4">
              <select value={slotForm.equipmentId} onChange={(e) => setSlotForm({ ...slotForm, equipmentId: e.target.value })} className="rounded-2xl border border-ink/20 p-3" required>
                <option value="">Choose equipment</option>
                {equipmentOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
              <div className="grid gap-4 sm:grid-cols-3">
                <input type="date" value={slotForm.slotDate} onChange={(e) => setSlotForm({ ...slotForm, slotDate: e.target.value })} className="rounded-2xl border border-ink/20 p-3" required />
                <input type="time" value={slotForm.startTime} onChange={(e) => setSlotForm({ ...slotForm, startTime: e.target.value })} className="rounded-2xl border border-ink/20 p-3" required />
                <input type="time" value={slotForm.endTime} onChange={(e) => setSlotForm({ ...slotForm, endTime: e.target.value })} className="rounded-2xl border border-ink/20 p-3" required />
              </div>
              <input value={slotForm.studentRollNumber} onChange={(e) => setSlotForm({ ...slotForm, studentRollNumber: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="Student roll number" />
              <textarea value={slotForm.notes} onChange={(e) => setSlotForm({ ...slotForm, notes: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="Notes (optional)" rows={3} />
              <button disabled={loading} className="btn-maroon py-3 text-sm font-semibold">{loading ? 'Saving...' : 'Create Slot'}</button>
            </form>
          </div>

          <div className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Upcoming Slots</h2>
            <div className="space-y-3">
              {bookings.map((slot) => (
                <div key={slot.id} className="rounded-3xl border border-ink/10 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="font-semibold">{slot.equipmentName || 'Unknown equipment'}</div>
                      <div className="text-sm text-ink/70">{slot.slotDate} · {slot.startTime} - {slot.endTime}</div>
                      <div className="text-sm text-ink/70">Student: {slot.studentRollNumber || 'None'}</div>
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">{slot.requestStatus || 'open'}</span>
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">{slot.status}</span>
                    </div>
                  </div>
                  {slot.notes ? <p className="mt-3 text-sm text-ink/70">{slot.notes}</p> : null}
                  {slot.requestStatus === 'pending' && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        onClick={() => handleUpdateBooking(slot.id, { requestStatus: 'approved' }, 'Booking request approved')}
                        disabled={loading}
                        className="rounded-full bg-maroon px-4 py-2 text-sm text-cream hover:bg-maroon/90 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleUpdateBooking(slot.id, { requestStatus: 'open', studentRollNumber: null }, 'Booking request rejected')}
                        disabled={loading}
                        className="rounded-full border border-maroon px-4 py-2 text-sm text-maroon hover:bg-maroon/5 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Issues' && (
        <section className="space-y-8">
          <div className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Reported Issues</h2>
            <div className="space-y-4">
              {issues.map((issue) => (
                <div key={issue.id} className="rounded-3xl border border-ink/10 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="font-semibold">{issue.equipmentName || 'Unknown equipment'}</div>
                      <div className="text-sm text-ink/70">{issue.description}</div>
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">{issue.status}</span>
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-ink">{issue.severity}</span>
                    </div>
                  </div>
                  <div className="mt-3 text-sm text-ink/70">Reported by: {issue.reportedByRollNumber}</div>
                  {issue.adminComment ? <div className="mt-2 text-sm text-ink/80">Admin note: {issue.adminComment}</div> : null}
                  <button onClick={() => handleResolveIssue(issue.id)} disabled={issue.status === 'resolved' || loading} className="mt-4 rounded-full bg-maroon px-4 py-2 text-sm text-cream hover:bg-maroon/90 disabled:cursor-not-allowed disabled:opacity-60">{issue.status === 'resolved' ? 'Resolved' : 'Mark as resolved'}</button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Settings' && (
        <section className="rounded-3xl border border-ink/20 bg-white/90 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Admin Settings</h2>
          <form onSubmit={handlePasswordChange} className="grid gap-4 max-w-xl">
            <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="Current password" required />
            <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="New password" required />
            <input type="password" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} className="rounded-2xl border border-ink/20 p-3" placeholder="Confirm new password" required />
            <button className="btn-maroon py-3 text-sm font-semibold">Change password</button>
          </form>
        </section>
      )}
    </div>
  );
};
