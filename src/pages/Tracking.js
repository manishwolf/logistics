import React, { useState } from 'react';
import { Search, Truck, MapPin, Clock, CheckCircle, Package, Navigation } from 'lucide-react';
import { useData } from '../context/DataContext';

const STATUS_STEPS = {
  'Pending': 0,
  'In Transit': 2,
  'Delivered': 3,
  'Cancelled': -1,
};

const STEPS = ['Order Placed', 'Picked Up', 'In Transit', 'Delivered'];

const statusBadge = (status) => {
  const map = {
    'In Transit': 'badge-blue',
    'Delivered': 'badge-green',
    'Pending': 'badge-yellow',
    'Cancelled': 'badge-red',
  };
  return <span className={map[status] || 'badge-gray'}>{status}</span>;
};

export default function Tracking() {
  const { loads } = useData();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const results = query.length >= 2
    ? loads.filter((l) =>
        l.id.toLowerCase().includes(query.toLowerCase()) ||
        l.vehicle.toLowerCase().includes(query.toLowerCase()) ||
        l.vin?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const inTransit = loads.filter((l) => l.status === 'In Transit');

  const selectLoad = (load) => {
    setSelected(load);
    setQuery(load.id);
  };

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Live Tracking</h1>
        <p className="text-gray-500 text-sm mt-0.5">Track your vehicle transports in real-time</p>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(null); }}
            placeholder="Enter Load ID, vehicle name or VIN..."
            className="input-field pl-9"
          />
        </div>
        {results.length > 0 && !selected && (
          <div className="mt-2 border border-gray-200 rounded-xl overflow-hidden">
            {results.map((l) => (
              <button
                key={l.id}
                onClick={() => selectLoad(l)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 border-b last:border-0 border-gray-100 text-left"
              >
                <Truck className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-gray-900">{l.id} — {l.vehicle}</p>
                  <p className="text-xs text-gray-500">{l.origin} → {l.destination}</p>
                </div>
                {statusBadge(l.status)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected load tracking */}
      {selected && (
        <div className="card space-y-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-gray-900">{selected.id}</h2>
                {statusBadge(selected.status)}
              </div>
              <p className="text-gray-500 text-sm mt-0.5">{selected.vehicle}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-blue-600 text-lg">{selected.rate}</p>
              <p className="text-xs text-gray-400">Transport rate</p>
            </div>
          </div>

          {/* Progress tracker */}
          {selected.status !== 'Cancelled' ? (
            <div className="relative">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-0 right-0 top-4 h-1 bg-gray-200 -z-0">
                  <div
                    className="h-full bg-blue-600 transition-all duration-500 rounded-full"
                    style={{ width: `${(STATUS_STEPS[selected.status] / (STEPS.length - 1)) * 100}%` }}
                  />
                </div>
                {STEPS.map((step, i) => {
                  const current = STATUS_STEPS[selected.status];
                  const done = i <= current;
                  return (
                    <div key={step} className="flex flex-col items-center z-10">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        done ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'
                      }`}>
                        {done ? (
                          i === current && i < 3
                            ? <Truck className="w-4 h-4 text-white" />
                            : <CheckCircle className="w-4 h-4 text-white" />
                        ) : (
                          <span className="text-xs text-gray-400 font-bold">{i + 1}</span>
                        )}
                      </div>
                      <p className={`text-xs mt-2 font-medium text-center max-w-[64px] ${done ? 'text-blue-600' : 'text-gray-400'}`}>
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-4 bg-red-50 rounded-xl">
              <p className="text-red-600 font-semibold">This load has been cancelled.</p>
            </div>
          )}

          {/* Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400 uppercase font-medium">From</p>
                <p className="text-sm font-semibold text-gray-800">{selected.origin}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Navigation className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400 uppercase font-medium">To</p>
                <p className="text-sm font-semibold text-gray-800">{selected.destination}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400 uppercase font-medium">Carrier</p>
                <p className="text-sm font-semibold text-gray-800">{selected.carrier}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400 uppercase font-medium">Est. Delivery</p>
                <p className="text-sm font-semibold text-gray-800">{selected.deliveryDate || '—'}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* In transit loads */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-3">
          In Transit ({inTransit.length})
        </h2>
        {inTransit.length === 0 ? (
          <div className="card text-center py-10">
            <Truck className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">No loads currently in transit</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inTransit.map((load) => (
              <button
                key={load.id}
                onClick={() => selectLoad(load)}
                className="card text-left hover:shadow-md transition-shadow hover:border-blue-200 border-2 border-transparent"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-blue-600 text-sm">{load.id}</p>
                      <span className="badge-blue">{load.status}</span>
                    </div>
                    <p className="font-semibold text-gray-900 text-sm mt-0.5">{load.vehicle}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {load.origin} → {load.destination}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Driver: {load.driver} · ETA: {load.deliveryDate}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
