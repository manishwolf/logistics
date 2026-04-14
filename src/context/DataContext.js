import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext(null);

const initialLoads = [
  {
    id: 'LD-001',
    origin: 'Los Angeles, CA',
    destination: 'Phoenix, AZ',
    vehicle: 'Ford F-150 2022',
    vin: '1FTFW1E84NFA12345',
    weight: '4,500 lbs',
    status: 'In Transit',
    carrier: 'Swift Transport',
    driver: 'Mike Rodriguez',
    pickupDate: '2026-04-10',
    deliveryDate: '2026-04-13',
    rate: '$850',
    notes: 'Handle with care — luxury vehicle',
    createdAt: '2026-04-08',
  },
  {
    id: 'LD-002',
    origin: 'Chicago, IL',
    destination: 'Detroit, MI',
    vehicle: 'Chevrolet Silverado 2021',
    vin: '2GCVKPEC7M1234567',
    weight: '5,200 lbs',
    status: 'Delivered',
    carrier: 'J.B. Hunt Transport',
    driver: 'Carlos Mendez',
    pickupDate: '2026-04-05',
    deliveryDate: '2026-04-07',
    rate: '$420',
    notes: '',
    createdAt: '2026-04-03',
  },
  {
    id: 'LD-003',
    origin: 'Dallas, TX',
    destination: 'Houston, TX',
    vehicle: 'Tesla Model 3 2023',
    vin: '5YJ3E1EA8PF123456',
    weight: '3,800 lbs',
    status: 'Pending',
    carrier: 'Unassigned',
    driver: 'Unassigned',
    pickupDate: '2026-04-15',
    deliveryDate: '2026-04-16',
    rate: '$320',
    notes: 'Electric vehicle — handle battery',
    createdAt: '2026-04-12',
  },
  {
    id: 'LD-004',
    origin: 'Miami, FL',
    destination: 'Atlanta, GA',
    vehicle: 'BMW X5 2022',
    vin: '5UXCR6C09N9A12345',
    weight: '4,900 lbs',
    status: 'Cancelled',
    carrier: 'Werner Enterprises',
    driver: 'Tom Wilson',
    pickupDate: '2026-04-08',
    deliveryDate: '2026-04-10',
    rate: '$690',
    notes: '',
    createdAt: '2026-04-06',
  },
];

const initialOrders = [
  {
    id: 'ORD-001',
    customer: 'AutoDealers Inc.',
    email: 'orders@autodealers.com',
    phone: '(555) 234-5678',
    loadId: 'LD-001',
    origin: 'Los Angeles, CA',
    destination: 'Phoenix, AZ',
    vehicle: 'Ford F-150 2022',
    status: 'Active',
    total: '$850',
    paymentStatus: 'Paid',
    createdAt: '2026-04-08',
    estimatedDelivery: '2026-04-13',
    notes: 'Priority order',
  },
  {
    id: 'ORD-002',
    customer: 'MidWest Auto Group',
    email: 'transport@midwestauto.com',
    phone: '(555) 876-5432',
    loadId: 'LD-002',
    origin: 'Chicago, IL',
    destination: 'Detroit, MI',
    vehicle: 'Chevrolet Silverado 2021',
    status: 'Completed',
    total: '$420',
    paymentStatus: 'Paid',
    createdAt: '2026-04-03',
    estimatedDelivery: '2026-04-07',
    notes: '',
  },
  {
    id: 'ORD-003',
    customer: 'Tesla Delivery LLC',
    email: 'logistics@tesladel.com',
    phone: '(555) 321-0987',
    loadId: 'LD-003',
    origin: 'Dallas, TX',
    destination: 'Houston, TX',
    vehicle: 'Tesla Model 3 2023',
    status: 'Pending',
    total: '$320',
    paymentStatus: 'Unpaid',
    createdAt: '2026-04-12',
    estimatedDelivery: '2026-04-16',
    notes: 'Awaiting carrier assignment',
  },
];

const initialListings = [
  {
    id: 'LST-001',
    title: '2022 Ford F-150 — Transport Available',
    vehicle: 'Ford F-150',
    year: '2022',
    vin: '1FTFW1E84NFA12345',
    type: 'Pickup Truck',
    origin: 'Los Angeles, CA',
    destination: 'Phoenix, AZ',
    price: '$850',
    status: 'Active',
    postedBy: 'John Carter',
    postedAt: '2026-04-08',
    description: 'Transport needed for F-150 pickup. Open carrier acceptable.',
    images: [],
  },
  {
    id: 'LST-002',
    title: '2023 Tesla Model 3 — Enclosed Transport',
    vehicle: 'Tesla Model 3',
    year: '2023',
    vin: '5YJ3E1EA8PF123456',
    type: 'Sedan',
    origin: 'Dallas, TX',
    destination: 'Houston, TX',
    price: '$320',
    status: 'Pending',
    postedBy: 'John Carter',
    postedAt: '2026-04-12',
    description: 'Electric vehicle requires enclosed carrier. Careful handling.',
    images: [],
  },
  {
    id: 'LST-003',
    title: '2021 BMW X5 — Luxury Transport',
    vehicle: 'BMW X5',
    year: '2021',
    vin: '5UXCR6C09N9A12345',
    type: 'SUV',
    origin: 'Miami, FL',
    destination: 'Atlanta, GA',
    price: '$690',
    status: 'Cancelled',
    postedBy: 'Mike Rodriguez',
    postedAt: '2026-04-06',
    description: 'Luxury SUV — enclosed trailer required.',
    images: [],
  },
];

export const DataProvider = ({ children }) => {
  const [loads, setLoads] = useState(initialLoads);
  const [orders, setOrders] = useState(initialOrders);
  const [listings, setListings] = useState(initialListings);

  const addLoad = (load) => {
    const newLoad = {
      ...load,
      id: `LD-${String(loads.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };
    setLoads((prev) => [newLoad, ...prev]);
    return newLoad;
  };

  const updateLoad = (id, updates) =>
    setLoads((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates } : l)));

  const deleteLoad = (id) => setLoads((prev) => prev.filter((l) => l.id !== id));

  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Pending',
      paymentStatus: 'Unpaid',
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrder = (id, updates) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...updates } : o)));

  const deleteOrder = (id) => setOrders((prev) => prev.filter((o) => o.id !== id));

  const addListing = (listing) => {
    const newListing = {
      ...listing,
      id: `LST-${String(listings.length + 1).padStart(3, '0')}`,
      postedAt: new Date().toISOString().split('T')[0],
      status: 'Active',
    };
    setListings((prev) => [newListing, ...prev]);
    return newListing;
  };

  const updateListing = (id, updates) =>
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates } : l)));

  const deleteListing = (id) => setListings((prev) => prev.filter((l) => l.id !== id));

  return (
    <DataContext.Provider
      value={{
        loads, addLoad, updateLoad, deleteLoad,
        orders, addOrder, updateOrder, deleteOrder,
        listings, addListing, updateListing, deleteListing,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
