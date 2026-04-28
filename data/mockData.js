export const foods = [
  {
    id: '1',
    title: 'Pizza',
    quantity: '10 Packs',
    expiry: '2 hrs left',
    image:
      'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Bread',
    quantity: '20 Pieces',
    expiry: '5 hrs left',
    image:
      'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Fruits',
    quantity: '5 Kg',
    expiry: 'Tomorrow',
    image:
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '4',
    title: 'Rice',
    quantity: '15 Kg',
    expiry: '3 days',
    image:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800&auto=format&fit=crop',
  },
];

export const pickups = [
  {
    id: '1',
    donor: 'Hotel Nepal',
    location: 'Lalitpur',
    food: 'Pizza - 10 packs',
    expiry: '2 hrs left',
    status: 'Pending',
  },
  {
    id: '2',
    donor: 'Bakery Shop',
    location: 'Kathmandu',
    food: 'Bread - 20 pcs',
    expiry: '5 hrs left',
    status: 'Completed',
  },
  {
    id: '3',
    donor: 'Fresh Mart',
    location: 'Bhaktapur',
    food: 'Fruits - 5 Kg',
    expiry: 'Tomorrow',
    status: 'Pending',
  },
];

export const notifications = [
  {
    id: '1',
    icon: 'time-outline',
    color: '#F0AD4E',
    title: 'Pickup in 1 hr',
    time: '25 mins ago',
  },
  {
    id: '2',
    icon: 'alert-circle-outline',
    color: '#D9534F',
    title: 'Donation Expiring',
    time: '30 mins ago',
  },
  {
    id: '3',
    icon: 'document-text-outline',
    color: '#5BC0DE',
    title: 'CSR Report Ready',
    time: '1 day ago',
  },
  {
    id: '4',
    icon: 'heart-outline',
    color: '#F45B5B',
    title: 'New Donation Added',
    time: '2 hrs ago',
  },
];

export const profile = {
  name: 'Janisha Rayamajhi',
  email: 'janisha@example.com',
  phone: '+977 9800000000',
  address: 'Kathmandu, Nepal',
};

export const stats = {
  totalDonated: 1250,
  pickupsCompleted: 320,
  monthly: [
    { month: 'Jan', value: 45 },
    { month: 'Feb', value: 60 },
    { month: 'Mar', value: 80 },
    { month: 'Apr', value: 55 },
    { month: 'May', value: 70 },
    { month: 'Jun', value: 90 },
  ],
};
