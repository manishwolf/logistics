import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Truck, MapPin, Calendar, DollarSign, User, FileText } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma',
  'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee',
  'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

const CARRIERS = [
  'Unassigned', 'Swift Transport', 'J.B. Hunt Transport', 'Werner Enterprises',
  'Schneider National', 'Old Dominion Freight', 'XPO Logistics', 'Estes Express',
  'AAA Cooper', 'R+L Carriers', 'FedEx Freight',
];

const empty = {
  vehicle: '', vin: '', weight: '', origin: '', destination: '',
  carrier: 'Unassigned', driver: 'Unassigned', pickupDate: '', deliveryDate: '',
  rate: '', notes: '', status: 'Pending',
};

export default function LoadForm() {
  const { id } = useParams();
  const { loads, addLoad, updateLoad } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const load = loads.find((l) => l.id === id);
      if (load) setForm(load);
      else navigate('/loads');
    }
  }, [id]);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.vehicle.trim()) e.vehicle = 'Vehicle is required';
    if (!form.origin.trim()) e.origin = 'Origin is required';
    if (!form.destination.trim()) e.destination = 'Destination is required';
    if (!form.pickupDate) e.pickupDate = 'Pickup date is required';
    if (!form.rate.trim()) e.rate = 'Rate is required';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    if (isEdit) {
      updateLoad(id, form);
    } else {
      addLoad({ ...form, postedBy: user?.name });
    }
    setSaving(false);
    setSuccess(true);
    setTimeout(() => navigate('/loads'), 1200);
  };

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/loads')} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{isEdit ? `Edit Load ${id}` : 'Create New Load'}</h1>
          <p className="text-gray-500 text-sm">{isEdit ? 'Update load details' : 'Fill in the vehicle transport details'}</p>
        </div>
      </div>

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl font-medium flex items-center gap-2">
          <span>✓</span> Load {isEdit ? 'updated' : 'created'} successfully! Redirecting...
        </div>
      )}

      <form onSubmit={submit} className="space-y-5">
        {/* Vehicle Info */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Vehicle Information</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Vehicle <span className="text-red-500">*</span></label>
              <input name="vehicle" value={form.vehicle} onChange={handle} placeholder="e.g. Ford F-150 2022" className={`input-field ${errors.vehicle ? 'border-red-400 ring-red-200' : ''}`} />
              {errors.vehicle && <p className="text-red-500 text-xs mt-1">{errors.vehicle}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">VIN Number</label>
              <input name="vin" value={form.vin} onChange={handle} placeholder="17-digit VIN" maxLength={17} className="input-field uppercase" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Vehicle Weight</label>
              <input name="weight" value={form.weight} onChange={handle} placeholder="e.g. 4,500 lbs" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Transport Rate <span className="text-red-500">*</span></label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input name="rate" value={form.rate} onChange={handle} placeholder="850" className={`input-field pl-9 ${errors.rate ? 'border-red-400' : ''}`} />
              </div>
              {errors.rate && <p className="text-red-500 text-xs mt-1">{errors.rate}</p>}
            </div>
          </div>
        </div>

        {/* Route */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Route Details</h3>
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
          </div>
        </div>

        {/* Schedule */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Schedule</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Pickup Date <span className="text-red-500">*</span></label>
              <input type="date" name="pickupDate" value={form.pickupDate} onChange={handle} className={`input-field ${errors.pickupDate ? 'border-red-400' : ''}`} />
              {errors.pickupDate && <p className="text-red-500 text-xs mt-1">{errors.pickupDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Delivery Date</label>
              <input type="date" name="deliveryDate" value={form.deliveryDate} onChange={handle} className="input-field" />
            </div>
          </div>
        </div>

        {/* Carrier & Driver */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Carrier & Driver</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Carrier</label>
              <select name="carrier" value={form.carrier} onChange={handle} className="input-field">
                {CARRIERS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Driver Name</label>
              <input name="driver" value={form.driver} onChange={handle} placeholder="Driver name" className="input-field" />
            </div>
            {isEdit && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                <select name="status" value={form.status} onChange={handle} className="input-field">
                  {['Pending', 'In Transit', 'Delivered', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Notes</h3>
          </div>
          <textarea name="notes" value={form.notes} onChange={handle} rows={3} placeholder="Special handling instructions, notes..." className="input-field resize-none" />
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/loads')} className="btn-secondary flex-1 sm:flex-none">
            Cancel
          </button>
          <button type="submit" disabled={saving || success} className="btn-primary flex-1 sm:flex-none flex items-center justify-center gap-2">
            {saving ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </>
            ) : (
              <><Save className="w-4 h-4" /> {isEdit ? 'Update Load' : 'Create Load'}</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
