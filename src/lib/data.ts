export type User = {
  name: string;
  dob: string;
  bloodType: string;
  avatarUrl: string;
  allergies: string[];
  medications: string[];
  conditions: string[];
  emergencyContacts: {
    name: string;
    relationship: string;
    phone: string;
  }[];
};

export type MedicalRecord = {
  id: string;
  date: string;
  type: 'Lab Report' | 'Prescription' | 'Consultation Note';
  title: string;
  doctor: string;
  hospital: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  avatarUrl: string;
  availability: string;
};

export const sampleUser: User = {
  name: 'Priya Sharma',
  dob: '15 Aug 1995',
  bloodType: 'O+',
  avatarUrl: 'https://picsum.photos/seed/user1/100/100',
  allergies: ['Penicillin', 'Dust Mites'],
  medications: ['Sumatriptan (for migraines)', 'Loratadine (for allergies)'],
  conditions: ['Chronic Migraines'],
  emergencyContacts: [
    { name: 'Anil Kumar', relationship: 'Husband', phone: '+91 98765 43210' },
    { name: 'Sunita Sharma', relationship: 'Mother', phone: '+91 98765 11223' },
  ],
};

export const sampleMedicalRecords: MedicalRecord[] = [
  { id: 'rec001', date: '2024-05-20', type: 'Lab Report', title: 'Complete Blood Count (CBC)', doctor: 'Dr. Mehta', hospital: 'Apollo Hospital, Kochi' },
  { id: 'rec002', date: '2024-05-15', type: 'Consultation Note', title: 'Follow-up for Migraine', doctor: 'Dr. Nair', hospital: 'Lakeshore Hospital, Kochi' },
  { id: 'rec003', date: '2024-05-15', type: 'Prescription', title: 'Sumatriptan 50mg', doctor: 'Dr. Nair', hospital: 'Lakeshore Hospital, Kochi' },
  { id: 'rec004', date: '2023-11-02', type: 'Lab Report', title: 'Lipid Profile', doctor: 'Dr. Mehta', hospital: 'Apollo Hospital, Kochi' },
];

export const sampleDoctors: Doctor[] = [
    { id: 'doc001', name: 'Dr. Rajesh Nair', specialty: 'General Physician', avatarUrl: 'https://picsum.photos/seed/doc1/100/100', availability: 'Mon, Wed, Fri (9am - 1pm)' },
    { id: 'doc002', name: 'Dr. Anjali Menon', specialty: 'Cardiologist', avatarUrl: 'https://picsum.photos/seed/doc2/100/100', availability: 'Tue, Thu (2pm - 5pm)' },
    { id: 'doc003', name: 'Dr. Vikram Singh', specialty: 'Dermatologist', avatarUrl: 'https://picsum.photos/seed/doc3/100/100', availability: 'Mon - Fri (10am - 4pm)' },
];
