import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Car, MapPin, DollarSign, FileText } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const TYPES = ['Sedan', 'SUV', 'Pickup Truck', 'Luxury', 'Electric', 'Motorcycle', 'Van', 'Coupe', 'Convertible', 'Other'];

const empty = {
  title: '', vehicle: '', year: '', vin: '', type: 'Sedan',
  origin: '', destination: '', price: '', description: '', status: 'Active',
};

export default function ListingForm() {
  const { id } = useParams();
  const { listings, addListing, updateListing } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const listing = listings.find((l) => l.id === id);
      if (listing) setForm(listing);
      else navigate('/listings');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => {
      const updated = { ...f, [name]: value };
      if ((name === 'vehicle' || name === 'year') && !isEdit) {
        updated.title = `${updated.year} ${updated.vehicle} — Transport Available`;
      }
      return updated;
    });
    setErrors((e) => ({ ...e, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.vehicle.trim()) e.vehicle = 'Vehicle name is required';
    if (!form.year.trim()) e.year = 'Year is required';
    if (!form.origin.trim()) e.origin = 'Origin is required';
    if (!form.destination.trim()) e.destination = 'Destination is required';
    if (!form.price.trim()) e.price = 'Price is required';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    if (isEdit) updateListing(id, form);
    else addListing({ ...form, postedBy: user?.name });
    setSaving(false);
    setSuccess(true);
    setTimeout(() => navigate('/listings'), 1200);
  };

  return (
    <div className="p-4 lg:p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/listings')} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{isEdit ? `Edit Listing ${id}` : 'Post New Listing'}</h1>
          <p className="text-gray-500 text-sm">Vehicle transport listing details</p>
        </div>
      </div>

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl font-medium">
          ✓ Listing {isEdit ? 'updated' : 'posted'} successfully! Redirecting...
        </div>
      )}

      <form onSubmit={submit} className="space-y-5">
        {/* Vehicle */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Car className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Vehicle Details</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Vehicle Make & Model <span className="text-red-500">*</span></label>
              <input name="vehicle" value={form.vehicle} onChange={handle} placeholder="e.g. Ford F-150" className={`input-field ${errors.vehicle ? 'border-red-400' : ''}`} />
              {errors.vehicle && <p className="text-red-500 text-xs mt-1">{errors.vehicle}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Year <span className="text-red-500">*</span></label>
              <input name="year" value={form.year} onChange={handle} placeholder="e.g. 2022" maxLength={4} className={`input-field ${errors.year ? 'border-red-400' : ''}`} />
              {errors.year && <p className="text-red-500 text-xs mt-1">{errors.year}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Vehicle Type</label>
              <select name="type" value={form.type} onChange={handle} className="input-field">
                {TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">VIN</label>
              <input name="vin" value={form.vin} onChange={handle} placeholder="17-digit VIN" maxLength={17} className="input-field uppercase" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Listing Title</label>
            <input name="title" value={form.title} onChange={handle} placeholder="Auto-generated from vehicle + year" className="input-field" />
          </div>
        </div>

        {/* Route & Price */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Route & Pricing</h3>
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
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Transport Price <span className="text-red-500">*</span></label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input name="price" value={form.price} onChange={handle} placeholder="850" className={`input-field pl-9 ${errors.price ? 'border-red-400' : ''}`} />
              </div>
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
            </div>
            {isEdit && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                <select name="status" value={form.status} onChange={handle} className="input-field">
                  {['Active', 'Pending', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Description</h3>
          </div>
          <textarea name="description" value={form.description} onChange={handle} rows={4} placeholder="Vehicle condition, transport requirements, special handling notes..." className="input-field resize-none" />
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/listings')} className="btn-secondary flex-1 sm:flex-none">Cancel</button>
          <button type="submit" disabled={saving || success} className="btn-primary flex-1 sm:flex-none flex items-center justify-center gap-2">
            {saving ? (
              <><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Saving...</>
            ) : (
              <><Save className="w-4 h-4" />{isEdit ? 'Update Listing' : 'Post Listing'}</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
