import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Truck, MapPin, Calendar, DollarSign, User, Hash, FileText } from 'lucide-react';
import { useData } from '../context/DataContext';

const STATUS_COLORS = {
  'In Transit': 'badge-blue',
  'Delivered': 'badge-green',
  'Pending': 'badge-yellow',
  'Cancelled': 'badge-red',
};

const Field = ({ label, value, icon: Icon }) => (
  <div className="flex items-start gap-3">
    {Icon && <Icon className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />}
    <div>
      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</p>
      <p className="text-sm text-gray-800 font-medium mt-0.5">{value || '—'}</p>
    </div>
  </div>
);

export default function LoadDetail() {
  const { id } = useParams();
  const { loads } = useData();
  const navigate = useNavigate();
  const load = loads.find((l) => l.id === id);

  if (!load) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Load not found.</p>
        <Link to="/loads" className="text-blue-600 text-sm mt-2 inline-block">Back to loads</Link>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/loads')} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{load.id}</h1>
              <span className={STATUS_COLORS[load.status] || 'badge-gray'}>{load.status}</span>
            </div>
            <p className="text-gray-500 text-sm mt-0.5">Created {load.createdAt}</p>
          </div>
        </div>
        <Link to={`/loads/${id}/edit`} className="btn-primary flex items-center gap-2 text-sm">
          <Edit className="w-4 h-4" /> Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Truck className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Vehicle Details</h3>
          </div>
          <Field label="Vehicle" value={load.vehicle} icon={Truck} />
          <Field label="VIN" value={load.vin} icon={Hash} />
          <Field label="Weight" value={load.weight} />
          <Field label="Transport Rate" value={load.rate} icon={DollarSign} />
        </div>

        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Route</h3>
          </div>
          <Field label="Origin" value={load.origin} icon={MapPin} />
          <Field label="Destination" value={load.destination} icon={MapPin} />
        </div>

        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Schedule</h3>
          </div>
          <Field label="Pickup Date" value={load.pickupDate} icon={Calendar} />
          <Field label="Delivery Date" value={load.deliveryDate} icon={Calendar} />
        </div>

        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Carrier & Driver</h3>
          </div>
          <Field label="Carrier" value={load.carrier} icon={Truck} />
          <Field label="Driver" value={load.driver} icon={User} />
        </div>
      </div>

      {load.notes && (
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Notes</h3>
          </div>
          <p className="text-sm text-gray-600">{load.notes}</p>
        </div>
      )}
    </div>
  );
}
