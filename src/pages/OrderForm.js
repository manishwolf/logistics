import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, User, Truck, MapPin, DollarSign, FileText } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const empty = {
  customer: '', email: '', phone: '', vehicle: '', origin: '', destination: '',
  loadId: '', estimatedDelivery: '', total: '', notes: '', status: 'Pending', paymentStatus: 'Unpaid',
};

export default function OrderForm() {
  const { id } = useParams();
  const { orders, addOrder, updateOrder, loads } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const order = orders.find((o) => o.id === id);
      if (order) setForm(order);
      else navigate('/orders');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: '' }));
    // Auto-fill from selected load
    if (name === 'loadId') {
      const load = loads.find((l) => l.id === value);
      if (load) {
        setForm((f) => ({
          ...f,
          loadId: value,
          vehicle: load.vehicle,
          origin: load.origin,
          destination: load.destination,
          total: load.rate,
          estimatedDelivery: load.deliveryDate,
        }));
      }
    }
  };

  const validate = () => {
    const e = {};
    if (!form.customer.trim()) e.customer = 'Customer name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    if (!form.vehicle.trim()) e.vehicle = 'Vehicle is required';
    if (!form.origin.trim()) e.origin = 'Origin is required';
    if (!form.destination.trim()) e.destination = 'Destination is required';
    if (!form.total.trim()) e.total = 'Total is required';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    if (isEdit) updateOrder(id, form);
    else addOrder({ ...form, createdBy: user?.name });
    setSaving(false);
    setSuccess(true);
    setTimeout(() => navigate('/orders'), 1200);
  };

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/orders')} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{isEdit ? `Edit Order ${id}` : 'Create New Order'}</h1>
          <p className="text-gray-500 text-sm">Customer transport order details</p>
        </div>
      </div>

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl font-medium">
          ✓ Order {isEdit ? 'updated' : 'created'} successfully! Redirecting...
        </div>
      )}

      <form onSubmit={submit} className="space-y-5">
        {/* Link to load */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Truck className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Link to Load (Optional)</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Existing Load</label>
            <select name="loadId" value={form.loadId} onChange={handle} className="input-field">
              <option value="">— Select a load —</option>
              {loads.map((l) => (
                <option key={l.id} value={l.id}>{l.id} — {l.vehicle} ({l.origin} → {l.destination})</option>
              ))}
            </select>
            <p className="text-xs text-gray-400 mt-1">Selecting a load will auto-fill vehicle and route details.</p>
          </div>
        </div>

        {/* Customer Info */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Customer Information</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Customer Name <span className="text-red-500">*</span></label>
              <input name="customer" value={form.customer} onChange={handle} placeholder="Company or person name" className={`input-field ${errors.customer ? 'border-red-400' : ''}`} />
              {errors.customer && <p className="text-red-500 text-xs mt-1">{errors.customer}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-red-500">*</span></label>
              <input name="email" type="email" value={form.email} onChange={handle} placeholder="customer@company.com" className={`input-field ${errors.email ? 'border-red-400' : ''}`} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
              <input name="phone" value={form.phone} onChange={handle} placeholder="(555) 000-0000" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Vehicle <span className="text-red-500">*</span></label>
              <input name="vehicle" value={form.vehicle} onChange={handle} placeholder="e.g. Ford F-150 2022" className={`input-field ${errors.vehicle ? 'border-red-400' : ''}`} />
              {errors.vehicle && <p className="text-red-500 text-xs mt-1">{errors.vehicle}</p>}
            </div>
          </div>
        </div>

        {/* Route & Schedule */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Route & Schedule</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Origin <span className="text-red-500">*</span></label>
              <input name="origin" value={form.origin} onChange={handle} placeholder="City, State" className={`input-field ${errors.origin ? 'border-red-400' : ''}`} />
              {errors.origin && <p className="text-red-500 text-xs mt-1">{errors.origin}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Destination <span className="text-red-500">*</span></label>
              <input name="destination" value={form.destination} onChange={handle} placeholder="City, State" className={`input-field ${errors.destination ? 'border-red-400' : ''}`} />
              {errors.destination && <p className="text-red-500 text-xs mt-1">{errors.destination}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Estimated Delivery</label>
              <input type="date" name="estimatedDelivery" value={form.estimatedDelivery} onChange={handle} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Total Amount <span className="text-red-500">*</span></label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input name="total" value={form.total} onChange={handle} placeholder="850" className={`input-field pl-9 ${errors.total ? 'border-red-400' : ''}`} />
              </div>
              {errors.total && <p className="text-red-500 text-xs mt-1">{errors.total}</p>}
            </div>
          </div>
        </div>

        {/* Status */}
        {isEdit && (
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">Order Status</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Order Status</label>
                <select name="status" value={form.status} onChange={handle} className="input-field">
                  {['Pending', 'Active', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Payment Status</label>
                <select name="paymentStatus" value={form.paymentStatus} onChange={handle} className="input-field">
                  {['Unpaid', 'Paid', 'Refunded'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Notes */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Notes</h3>
          </div>
          <textarea name="notes" value={form.notes} onChange={handle} rows={3} placeholder="Order notes, special instructions..." className="input-field resize-none" />
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/orders')} className="btn-secondary flex-1 sm:flex-none">Cancel</button>
          <button type="submit" disabled={saving || success} className="btn-primary flex-1 sm:flex-none flex items-center justify-center gap-2">
            {saving ? (
              <><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Saving...</>
            ) : (
              <><Save className="w-4 h-4" />{isEdit ? 'Update Order' : 'Create Order'}</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
