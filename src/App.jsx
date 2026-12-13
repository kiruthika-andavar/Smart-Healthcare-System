import React, { useState, useMemo, useEffect } from 'react';
import {
  HeartPulse, Calendar, FileText, Brain, Pill, Bell, User, LogOut,
  Search, MapPin, Clock, Star, ShieldCheck, CheckCircle2, AlertCircle,
  X, Plus, Download, Upload, Activity, Users, Stethoscope, Building2,
  ChevronRight, Menu, Lock, Mail, Phone, Award, Sparkles, SlidersHorizontal,
  ArrowRight, RefreshCw, Check, Eye, FileCheck, Server, Database, Cpu,
  Cloud, Code2, Terminal, Layers, TrendingUp, UserCheck, UserX, CalendarCheck,
  AlertTriangle, Info, Edit3, Send, ExternalLink
} from 'lucide-react';

// ============================================================================
// INITIAL REALISTIC SAMPLE DATA
// ============================================================================

const INITIAL_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Priya Nair, MD',
    email: 'priya.nair@smartcare.health',
    specialization: 'Cardiology',
    department: 'Heart & Vascular Institute',
    location: 'Chennai Metro Medical Center',
    experience: 14,
    rating: 4.9,
    reviews: 218,
    fee: 85,
    verified: true,
    status: 'Active',
    licenseNumber: 'MCI-TN-48291',
    bio: 'Senior Interventional Cardiologist specializing in preventive cardiology, heart failure management, and non-invasive cardiac imaging.',
    education: 'MD Cardiology - AIIMS New Delhi',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    slots: ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'],
    avatarBg: 'bg-teal-600'
  },
  {
    id: 'doc-2',
    name: 'Dr. Arjun Mehta, DM',
    email: 'arjun.mehta@smartcare.health',
    specialization: 'Neurology',
    department: 'Neurosciences & Spine',
    location: 'Bengaluru Tech Park Clinic',
    experience: 11,
    rating: 4.8,
    reviews: 174,
    fee: 95,
    verified: true,
    status: 'Active',
    licenseNumber: 'MCI-KA-77310',
    bio: 'Board-certified Neurologist focusing on migraine disorders, neuro-rehabilitation, epilepsy care, and cognitive health.',
    education: 'DM Neurology - NIMHANS',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat'],
    slots: ['09:30 AM', '11:00 AM', '01:30 PM', '04:00 PM'],
    avatarBg: 'bg-blue-800'
  },
  {
    id: 'doc-3',
    name: 'Dr. Ananya Sharma, MD',
    email: 'ananya.sharma@smartcare.health',
    specialization: 'Pediatrics',
    department: 'Child & Adolescent Wellness',
    location: 'Madurai Central Hospital',
    experience: 9,
    rating: 4.9,
    reviews: 312,
    fee: 65,
    verified: true,
    status: 'Active',
    licenseNumber: 'MCI-TN-91042',
    bio: 'Compassionate Pediatrician dedicated to newborn care, childhood immunizations, nutrition, and developmental pediatrics.',
    education: 'MD Pediatrics - CMC Vellore',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat'],
    slots: ['09:00 AM', '10:30 AM', '12:00 PM', '03:00 PM', '04:30 PM'],
    avatarBg: 'bg-emerald-600'
  },
  {
    id: 'doc-4',
    name: 'Dr. Vikramaditya Rao, MBBS, MD',
    email: 'vikram.rao@smartcare.health',
    specialization: 'General Medicine',
    department: 'Internal Medicine & Primary Care',
    location: 'Chennai Metro Medical Center',
    experience: 16,
    rating: 4.7,
    reviews: 405,
    fee: 60,
    verified: true,
    status: 'Active',
    licenseNumber: 'MCI-TN-31904',
    bio: 'Internal Medicine specialist experienced in chronic disease management, diabetes, hypertension, and infectious diseases.',
    education: 'MD General Medicine - Madras Medical College',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['08:30 AM', '10:00 AM', '11:30 AM', '02:30 PM', '04:00 PM', '05:30 PM'],
    avatarBg: 'bg-slate-800'
  },
  {
    id: 'doc-5',
    name: 'Dr. Meera Krishnan, MD',
    email: 'meera.krishnan@smartcare.health',
    specialization: 'Dermatology',
    department: 'Skin, Hair & Aesthetic Medicine',
    location: 'Coimbatore Specialty Hub',
    experience: 8,
    rating: 4.8,
    reviews: 156,
    fee: 75,
    verified: true,
    status: 'Active',
    licenseNumber: 'MCI-TN-66418',
    bio: 'Clinical Dermatologist treating autoimmune skin conditions, eczema, acne, and preventive skin screenings.',
    education: 'MD Dermatology - JIPMER',
    availableDays: ['Tue', 'Thu', 'Fri', 'Sat'],
    slots: ['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM'],
    avatarBg: 'bg-teal-700'
  },
  {
    id: 'doc-6',
    name: 'Dr. Rohan Kapoor, MS',
    email: 'rohan.kapoor@smartcare.health',
    specialization: 'Orthopedics',
    department: 'Bone, Joint & Sports Medicine',
    location: 'Bengaluru Tech Park Clinic',
    experience: 6,
    rating: 4.6,
    reviews: 89,
    fee: 90,
    verified: false,
    status: 'Pending Verification',
    licenseNumber: 'MCI-KA-88219',
    bio: 'Orthopedic surgeon specializing in sports injuries, arthroscopy, and joint preservation therapies.',
    education: 'MS Orthopedics - KMC Manipal',
    availableDays: ['Mon', 'Wed', 'Fri'],
    slots: ['10:00 AM', '01:00 PM', '04:00 PM'],
    avatarBg: 'bg-indigo-700'
  }
];

const INITIAL_PATIENTS = [
  {
    id: 'pat-1',
    name: 'Karthik Subramanian',
    email: 'karthik.s@example.com',
    phone: '+91 98401 23456',
    age: 34,
    gender: 'Male',
    bloodGroup: 'O+',
    allergies: 'Penicillin, Dust Mites',
    emergencyContact: 'Deepa Subramanian (+91 98401 98765)',
    address: '42 Anna Nagar West, Chennai, TN',
    status: 'Active',
    registeredDate: '2026-01-12'
  },
  {
    id: 'pat-2',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@example.com',
    phone: '+91 98802 55412',
    age: 29,
    gender: 'Female',
    bloodGroup: 'A+',
    allergies: 'None Known',
    emergencyContact: 'Harish Reddy (+91 98802 11223)',
    address: '18 Indiranagar 2nd Stage, Bengaluru, KA',
    status: 'Active',
    registeredDate: '2026-02-04'
  },
  {
    id: 'pat-3',
    name: 'Mohammed Farhan',
    email: 'm.farhan@example.com',
    phone: '+91 94431 77890',
    age: 47,
    gender: 'Male',
    bloodGroup: 'B+',
    allergies: 'Sulfa Drugs',
    emergencyContact: 'Ayesha Farhan (+91 94431 33445)',
    address: '9 KK Nagar Main Road, Madurai, TN',
    status: 'Active',
    registeredDate: '2026-03-19'
  }
];

const INITIAL_APPOINTMENTS = [
  {
    id: 'APT-1041',
    patientId: 'pat-1',
    patientName: 'Karthik Subramanian',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Nair, MD',
    specialization: 'Cardiology',
    location: 'Chennai Metro Medical Center',
    date: '2026-12-08',
    time: '10:00 AM',
    type: 'In-Person Consultation',
    reason: 'Routine annual cardiac checkup and mild palpitations review',
    status: 'Confirmed'
  },
  {
    id: 'APT-1042',
    patientId: 'pat-1',
    patientName: 'Karthik Subramanian',
    doctorId: 'doc-4',
    doctorName: 'Dr. Vikramaditya Rao, MBBS, MD',
    specialization: 'General Medicine',
    location: 'Chennai Metro Medical Center',
    date: '2026-12-12',
    time: '11:30 AM',
    type: 'Telehealth Video',
    reason: 'Follow-up on seasonal fatigue and vitamin panel results',
    status: 'Pending'
  },
  {
    id: 'APT-1035',
    patientId: 'pat-1',
    patientName: 'Karthik Subramanian',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Nair, MD',
    specialization: 'Cardiology',
    location: 'Chennai Metro Medical Center',
    date: '2026-11-14',
    time: '02:00 PM',
    type: 'In-Person Consultation',
    reason: 'Blood pressure monitoring and ECG assessment',
    status: 'Completed'
  },
  {
    id: 'APT-1044',
    patientId: 'pat-2',
    patientName: 'Sneha Reddy',
    doctorId: 'doc-2',
    doctorName: 'Dr. Arjun Mehta, DM',
    specialization: 'Neurology',
    location: 'Bengaluru Tech Park Clinic',
    date: '2026-12-09',
    time: '09:30 AM',
    type: 'In-Person Consultation',
    reason: 'Recurring tension headaches and sleep posture evaluation',
    status: 'Confirmed'
  },
  {
    id: 'APT-1045',
    patientId: 'pat-3',
    patientName: 'Mohammed Farhan',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Nair, MD',
    specialization: 'Cardiology',
    location: 'Chennai Metro Medical Center',
    date: '2026-12-10',
    time: '03:30 PM',
    type: 'In-Person Consultation',
    reason: 'Lipid profile review and preventive cardiology plan',
    status: 'Pending'
  }
];

const INITIAL_RECORDS = [
  {
    id: 'REC-8801',
    patientId: 'pat-1',
    patientName: 'Karthik Subramanian',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Nair, MD',
    department: 'Cardiology',
    date: '2026-11-14',
    title: '12-Lead Resting ECG & Echocardiogram Report',
    recordType: 'Diagnostic Lab Report',
    diagnosis: 'Normal Sinus Rhythm; Borderline Stage-1 Hypertension (132/84 mmHg)',
    treatment: 'Recommended DASH dietary modifications, 30 mins aerobic exercise 5x/week, and home BP log.',
    vitals: { bp: '132/84 mmHg', hr: '74 bpm', temp: '98.4°F', spo2: '99%' },
    fileSize: '1.4 MB • PDF'
  },
  {
    id: 'REC-8794',
    patientId: 'pat-1',
    patientName: 'Karthik Subramanian',
    doctorId: 'doc-4',
    doctorName: 'Dr. Vikramaditya Rao, MBBS, MD',
    department: 'General Medicine',
    date: '2026-10-02',
    title: 'Comprehensive Metabolic & Complete Blood Count (CBC)',
    recordType: 'Laboratory Panel',
    diagnosis: 'Mild Vitamin D3 Insufficiency (21 ng/mL); Normal HbA1c (5.3%)',
    treatment: 'Initiated Cholecalciferol 60,000 IU weekly supplementation for 8 weeks.',
    vitals: { bp: '126/80 mmHg', hr: '72 bpm', temp: '98.6°F', spo2: '99%' },
    fileSize: '920 KB • PDF'
  },
  {
    id: 'REC-8812',
    patientId: 'pat-2',
    patientName: 'Sneha Reddy',
    doctorId: 'doc-2',
    doctorName: 'Dr. Arjun Mehta, DM',
    department: 'Neurology',
    date: '2026-11-22',
    title: 'Cranial MRI & Neurological Evaluation Summary',
    recordType: 'Imaging & Clinical Note',
    diagnosis: 'Episodic Tension-Type Headache; No intracranial abnormality',
    treatment: 'Ergonomic workstation adjustments, hydration protocol, and targeted abortive therapy.',
    vitals: { bp: '118/76 mmHg', hr: '68 bpm', temp: '98.2°F', spo2: '99%' },
    fileSize: '4.2 MB • DICOM/PDF'
  }
];

const INITIAL_PRESCRIPTIONS = [
  {
    id: 'RX-501',
    patientId: 'pat-1',
    patientName: 'Karthik Subramanian',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Nair, MD',
    dateIssued: '2026-11-14',
    diagnosis: 'Borderline Hypertension & Cardiovascular Wellness',
    status: 'Active',
    refillsRemaining: 2,
    medicines: [
      {
        name: 'Telmisartan 20mg',
        dosage: '1 Tablet (20 mg)',
        frequency: 'Once daily (Morning after breakfast)',
        scheduleTime: '08:30 AM',
        startDate: '2026-11-15',
        endDate: '2027-02-15',
        takenToday: true,
        missedDoseAlert: false
      },
      {
        name: 'Omega-3 Fatty Acids (EPA/DHA)',
        dosage: '1 Softgel (1000 mg)',
        frequency: 'Once daily (After dinner)',
        scheduleTime: '09:00 PM',
        startDate: '2026-11-15',
        endDate: '2027-01-15',
        takenToday: false,
        missedDoseAlert: false
      }
    ]
  },
  {
    id: 'RX-489',
    patientId: 'pat-1',
    patientName: 'Karthik Subramanian',
    doctorId: 'doc-4',
    doctorName: 'Dr. Vikramaditya Rao, MBBS, MD',
    dateIssued: '2026-10-02',
    diagnosis: 'Vitamin D3 Insufficiency',
    status: 'Refill Due',
    refillsRemaining: 0,
    medicines: [
      {
        name: 'Cholecalciferol 60,000 IU',
        dosage: '1 Capsule',
        frequency: 'Once weekly (Sunday morning)',
        scheduleTime: '09:00 AM',
        startDate: '2026-10-04',
        endDate: '2026-12-06',
        takenToday: false,
        missedDoseAlert: true
      }
    ]
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    role: 'PATIENT',
    type: 'Appointment Confirmation',
    title: 'Appointment Confirmed with Dr. Priya Nair',
    message: 'Your Cardiology consultation on Dec 8, 2026 at 10:00 AM is confirmed.',
    time: '18 mins ago',
    read: false,
    emailSent: true
  },
  {
    id: 'NOTIF-2',
    role: 'PATIENT',
    type: 'Medication Reminder',
    title: 'Evening Medication Schedule',
    message: 'Reminder to take Omega-3 Fatty Acids (1000 mg) at 09:00 PM after dinner.',
    time: '1 hour ago',
    read: false,
    emailSent: false
  },
  {
    id: 'NOTIF-3',
    role: 'PATIENT',
    type: 'Laboratory Result',
    title: 'Lab Report Ready for Download',
    message: 'Your 12-Lead Resting ECG & Echocardiogram Report has been uploaded by Cardiology.',
    time: 'Yesterday',
    read: true,
    emailSent: true
  },
  {
    id: 'NOTIF-4',
    role: 'DOCTOR',
    type: 'Appointment Request',
    title: 'New Booking Request: Mohammed Farhan',
    message: 'Patient requested a Cardiology slot on Dec 10, 2026 at 03:30 PM.',
    time: '25 mins ago',
    read: false,
    emailSent: true
  },
  {
    id: 'NOTIF-5',
    role: 'ADMIN',
    type: 'Credential Verification',
    title: 'Doctor Verification Pending: Dr. Rohan Kapoor',
    message: 'Medical Council License MCI-KA-88219 submitted for Orthopedics department onboarding.',
    time: '2 hours ago',
    read: false,
    emailSent: true
  }
];

const AUDIT_LOGS = [
  { id: 'LOG-901', actor: 'Dr. Priya Nair', role: 'DOCTOR', action: 'Uploaded diagnostic ECG report REC-8801 (AES-256 encrypted)', timestamp: '2026-12-05 14:42 IST' },
  { id: 'LOG-902', actor: 'Karthik Subramanian', role: 'PATIENT', action: 'Booked appointment APT-1042 via JWT authenticated session', timestamp: '2026-12-05 13:15 IST' },
  { id: 'LOG-903', actor: 'System Admin', role: 'ADMIN', action: 'Verified HIPAA/DISHA audit compliance snapshot & S3 backup integrity', timestamp: '2026-12-05 11:00 IST' },
  { id: 'LOG-904', actor: 'Dr. Rohan Kapoor', role: 'DOCTOR', action: 'Submitted practitioner registration & license MCI-KA-88219', timestamp: '2026-12-04 18:20 IST' }
];

// ============================================================================
// AI SYMPTOM CHECKER ENGINE (MODULAR NLP TRIAGE SIMULATION)
// ============================================================================

const SYMPTOM_SUGGESTIONS = [
  'Chest tightness', 'Shortness of breath', 'Persistent headache', 'Dizziness',
  'Fever & chills', 'Fatigue', 'Joint pain', 'Skin rash', 'Sore throat',
  'Nausea', 'Blurred vision', 'Back pain'
];

function analyzeSymptomsNLP({ selectedSymptoms, customText, duration }) {
  const combined = `${selectedSymptoms.join(' ')} ${customText}`.toLowerCase();

  if (combined.includes('chest') || combined.includes('heart') || combined.includes('palpitation') || combined.includes('breath')) {
    return {
      urgency: 'Moderate-to-High Priority',
      urgencyColor: 'amber',
      specialization: 'Cardiology',
      department: 'Heart & Vascular Institute',
      confidence: '92.4%',
      latency: '0.42s',
      explanations: [
        'Cardiopulmonary exertion or mild myocardial strain indicators detected in symptom description.',
        'Autonomic blood pressure fluctuation or stress-induced palpitations.',
        'Potential respiratory or vascular evaluation warranted given symptom duration (' + duration + ').'
      ],
      recommendation: 'Schedule an evaluation with a Cardiologist for a 12-lead ECG and blood pressure assessment. Seek immediate emergency care if severe chest pain radiates to the arm or jaw.'
    };
  }

  if (combined.includes('headache') || combined.includes('dizz') || combined.includes('vision') || combined.includes('numb') || combined.includes('migraine')) {
    return {
      urgency: 'Standard Clinical Priority',
      urgencyColor: 'teal',
      specialization: 'Neurology',
      department: 'Neurosciences & Spine',
      confidence: '89.7%',
      latency: '0.38s',
      explanations: [
        'Primary cephalalgia patterns consistent with tension-type headache or vascular migraine.',
        'Cervicogenic nerve tension or visual/screen strain exacerbated over ' + duration + '.',
        'Vestibular or hydration-related dizziness requiring targeted neurological screening.'
      ],
      recommendation: 'Consult a Neurologist to evaluate headache triggers, cranial nerve function, and preventive care strategies.'
    };
  }

  if (combined.includes('rash') || combined.includes('skin') || combined.includes('itch') || combined.includes('acne')) {
    return {
      urgency: 'Routine Outpatient Priority',
      urgencyColor: 'emerald',
      specialization: 'Dermatology',
      department: 'Skin, Hair & Aesthetic Medicine',
      confidence: '94.1%',
      latency: '0.31s',
      explanations: [
        'Localized contact dermatitis or inflammatory epidermal response.',
        'Allergic urticaria or seasonal barrier sensitivity persisting for ' + duration + '.'
      ],
      recommendation: 'Book an outpatient visit with a Dermatologist for visual dermoscopy and targeted topical therapy.'
    };
  }

  return {
    urgency: 'Standard Clinical Priority',
    urgencyColor: 'teal',
    specialization: 'General Medicine',
    department: 'Internal Medicine & Primary Care',
    confidence: '88.5%',
    latency: '0.35s',
    explanations: [
      'Systemic viral or mild inflammatory response consistent with generalized malaise.',
      'Metabolic fatigue, nutritional deficiency, or seasonal infection lasting ' + duration + '.',
      'Baseline primary care workup (CBC, CRP, metabolic panel) recommended.'
    ],
    recommendation: 'Consult an Internal Medicine / General Physician for comprehensive physical examination and baseline laboratory testing.'
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Auth & Navigation State
  const [currentUser, setCurrentUser] = useState(null); // { role: 'PATIENT'|'DOCTOR'|'ADMIN', id, name, email, token }
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals & Drawers
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login', defaultRole: 'PATIENT' });
  const [architectureModalOpen, setArchitectureModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Core Domain State
  const [doctors, setDoctors] = useState(INITIAL_DOCTORS);
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [prescriptions, setPrescriptions] = useState(INITIAL_PRESCRIPTIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState(AUDIT_LOGS);

  // Cross-view prefill state (e.g., clicking "Book Slot" on a doctor card or AI Symptom Checker)
  const [preselectedDoctorId, setPreselectedDoctorId] = useState('doc-1');
  const [doctorFilterSpec, setDoctorFilterSpec] = useState('All');

  // Helper: Show Toast
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  // Helper: Add Audit Log
  const logActivity = (actor, role, action) => {
    const newLog = {
      id: `LOG-${Math.floor(905 + Math.random() * 90)}`,
      actor,
      role,
      action,
      timestamp: 'Just now'
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Quick Demo Role Switcher or Auth Login
  const handleLoginSuccess = (role, customUser = null) => {
    if (role === 'PATIENT') {
      const p = customUser || patients[0];
      setCurrentUser({
        role: 'PATIENT',
        id: p.id,
        name: p.name,
        email: p.email,
        token: customUser?.token || ''
      });
      setActiveTab('dashboard');
      showToast(`Welcome back, ${p.name}! Authenticated via JWT.`);
    } else if (role === 'DOCTOR') {
      const d = customUser || doctors[0];
      setCurrentUser({
        role: 'DOCTOR',
        id: d.id,
        name: d.name,
        email: d.email,
        specialization: d.specialization,
        token: customUser?.token || ''
      });
      setActiveTab('doc-dashboard');
      showToast(`Signed in as ${d.name} (${d.specialization})`);
    } else if (role === 'ADMIN') {
      setCurrentUser({
        role: 'ADMIN',
        id: 'admin-1',
        name: 'Dr. Kavitha Sundaram (CMO & Admin)',
        email: 'admin@smartcare.health',
        token: customUser?.token || ''
      });
      setActiveTab('admin-dashboard');
      showToast('Authenticated into Administrator Control Center');
    }
    setAuthModal({ open: false, mode: 'login', defaultRole: 'PATIENT' });
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
    setMobileMenuOpen(false);
    showToast('Session terminated securely. JWT token cleared.', 'info');
  };

  // Trigger booking flow from landing page or AI checker
  const initiateBooking = (doctorId = null, specialization = 'All') => {
    if (doctorId) setPreselectedDoctorId(doctorId);
    if (specialization) setDoctorFilterSpec(specialization);

    if (!currentUser || currentUser.role !== 'PATIENT') {
      const p = patients[0];
      setCurrentUser({
        role: 'PATIENT',
        id: p.id,
        name: p.name,
        email: p.email,
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.patient_demo'
      });
      showToast('Signed into Patient Demo Portal to complete your booking');
    }
    setActiveTab('book-appointment');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-teal-100 selection:text-teal-900">
      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 animate-fade-in max-w-md">
          {toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main View Switcher: Public Landing vs Authenticated Role Portals */}
      {!currentUser ? (
        <LandingPage
          doctors={doctors.filter((d) => d.verified)}
          onOpenAuth={(mode = 'login', defaultRole = 'PATIENT') =>
            setAuthModal({ open: true, mode, defaultRole })
          }
          onQuickLogin={handleLoginSuccess}
          onBookDoctor={(docId) => initiateBooking(docId)}
          onOpenArchitecture={() => setArchitectureModalOpen(true)}
          showToast={showToast}
        />
      ) : (
        <AuthenticatedLayout
          currentUser={currentUser}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          onLogout={handleLogout}
          onSwitchRole={handleLoginSuccess}
          onOpenArchitecture={() => setArchitectureModalOpen(true)}
          unreadCount={
            notifications.filter((n) => n.role === currentUser.role && !n.read).length
          }
        >
          {currentUser.role === 'PATIENT' && (
            <PatientPortal
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              currentUser={currentUser}
              patient={patients.find((p) => p.id === currentUser.id) || patients[0]}
              setPatients={setPatients}
              doctors={doctors.filter((d) => d.verified)}
              appointments={appointments}
              setAppointments={setAppointments}
              records={records}
              prescriptions={prescriptions}
              setPrescriptions={setPrescriptions}
              notifications={notifications}
              setNotifications={setNotifications}
              preselectedDoctorId={preselectedDoctorId}
              setPreselectedDoctorId={setPreselectedDoctorId}
              doctorFilterSpec={doctorFilterSpec}
              setDoctorFilterSpec={setDoctorFilterSpec}
              showToast={showToast}
              logActivity={logActivity}
            />
          )}

          {currentUser.role === 'DOCTOR' && (
            <DoctorPortal
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              doctor={doctors.find((d) => d.id === currentUser.id) || doctors[0]}
              setDoctors={setDoctors}
              patients={patients}
              appointments={appointments}
              setAppointments={setAppointments}
              records={records}
              setRecords={setRecords}
              prescriptions={prescriptions}
              setPrescriptions={setPrescriptions}
              notifications={notifications}
              setNotifications={setNotifications}
              showToast={showToast}
              logActivity={logActivity}
            />
          )}

          {currentUser.role === 'ADMIN' && (
            <AdminPortal
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              doctors={doctors}
              setDoctors={setDoctors}
              patients={patients}
              setPatients={setPatients}
              appointments={appointments}
              records={records}
              auditLogs={auditLogs}
              notifications={notifications}
              setNotifications={setNotifications}
              showToast={showToast}
              logActivity={logActivity}
            />
          )}
        </AuthenticatedLayout>
      )}

      {/* Auth Modal (Login & Registration for Patient, Doctor, Admin + Google OAuth) */}
      {authModal.open && (
        <AuthModal
          mode={authModal.mode}
          defaultRole={authModal.defaultRole}
          onClose={() => setAuthModal({ ...authModal, open: false })}
          onSuccess={handleLoginSuccess}
          onRegisterPatient={(newPatient) => {
            setPatients((prev) => [newPatient, ...prev]);
            logActivity(newPatient.name, 'PATIENT', 'Registered new patient account');
            handleLoginSuccess('PATIENT', newPatient);
          }}
          onRegisterDoctor={(newDoctor) => {
            setDoctors((prev) => [newDoctor, ...prev]);
            setNotifications((prev) => [
              {
                id: `NOTIF-${Date.now()}`,
                role: 'ADMIN',
                type: 'Credential Verification',
                title: `New Doctor Registration: ${newDoctor.name}`,
                message: `License ${newDoctor.licenseNumber} (${newDoctor.specialization}) awaiting admin verification.`,
                time: 'Just now',
                read: false,
                emailSent: true
              },
              ...prev
            ]);
            logActivity(newDoctor.name, 'DOCTOR', 'Registered practitioner account (Pending Verification)');
            handleLoginSuccess('DOCTOR', newDoctor);
          }}
        />
      )}

      {/* Full-Stack Architecture & API Blueprint Inspector Modal */}
      {architectureModalOpen && (
        <ArchitectureBlueprintModal onClose={() => setArchitectureModalOpen(false)} />
      )}
    </div>
  );
}

// ============================================================================
// 1. PUBLIC LANDING PAGE
// ============================================================================

function LandingPage({
  doctors,
  onOpenAuth,
  onQuickLogin,
  onBookDoctor,
  onOpenArchitecture,
  showToast
}) {
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      showToast('Please complete all required fields.', 'error');
      return;
    }
    showToast('Thank you! Our healthcare support team will respond within 2 hours.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Demo Role Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-medium">
              <Sparkles className="w-3.5 h-3.5" /> Interactive SaaS Demo
            </span>
            <span className="hidden sm:inline text-slate-400">
              Instant Role-Based Access Switcher (JWT + RBAC):
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onQuickLogin('PATIENT')}
              className="px-2.5 py-1 rounded-md bg-teal-600 hover:bg-teal-500 text-white font-medium transition"
            >
              Patient Portal
            </button>
            <button
              onClick={() => onQuickLogin('DOCTOR')}
              className="px-2.5 py-1 rounded-md bg-blue-700 hover:bg-blue-600 text-white font-medium transition"
            >
              Doctor Portal
            </button>
            <button
              onClick={() => onQuickLogin('ADMIN')}
              className="px-2.5 py-1 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white font-medium transition"
            >
              Admin Portal
            </button>
            <button
              onClick={onOpenArchitecture}
              className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 font-medium flex items-center gap-1 transition"
            >
              <Code2 className="w-3.5 h-3.5" /> Full-Stack Blueprint
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-blue-900 flex items-center justify-center text-white shadow-md">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                SmartCare<span className="text-teal-600">Health</span>
              </span>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Clinical & EHR Platform
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-teal-600 transition">Services</a>
            <a href="#how-it-works" className="hover:text-teal-600 transition">How It Works</a>
            <a href="#doctors" className="hover:text-teal-600 transition">Featured Doctors</a>
            <a href="#features" className="hover:text-teal-600 transition">Platform Features</a>
            <a href="#contact" className="hover:text-teal-600 transition">Contact</a>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => onOpenAuth('login', 'PATIENT')}
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-teal-700 transition"
            >
              Sign In
            </button>
            <button
              onClick={() => onBookDoctor()}
              className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-teal-600 hover:bg-teal-700 text-white shadow-sm transition flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4" /> Book Appointment
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileNavOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
            <a href="#services" onClick={() => setMobileNavOpen(false)} className="block py-2 text-sm font-medium text-slate-700">Services</a>
            <a href="#how-it-works" onClick={() => setMobileNavOpen(false)} className="block py-2 text-sm font-medium text-slate-700">How It Works</a>
            <a href="#doctors" onClick={() => setMobileNavOpen(false)} className="block py-2 text-sm font-medium text-slate-700">Featured Doctors</a>
            <a href="#features" onClick={() => setMobileNavOpen(false)} className="block py-2 text-sm font-medium text-slate-700">Platform Features</a>
            <a href="#contact" onClick={() => setMobileNavOpen(false)} className="block py-2 text-sm font-medium text-slate-700">Contact</a>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => { setMobileNavOpen(false); onOpenAuth('login', 'PATIENT'); }}
                className="w-full py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800"
              >
                Sign In / Register
              </button>
              <button
                onClick={() => { setMobileNavOpen(false); onBookDoctor(); }}
                className="w-full py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/60 via-white to-white pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                HIPAA-Ready EHR • AI Symptom Triage • Real-Time Scheduling
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Smart Healthcare,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-900">
                  Better Living.
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                Connect seamlessly with verified specialists, manage encrypted electronic medical records, receive AI-assisted preliminary symptom triage, and stay on top of digital prescriptions—all in one unified healthcare platform.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onOpenAuth('register', 'PATIENT')}
                  className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-lg shadow-slate-900/15 transition flex items-center gap-2"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onBookDoctor()}
                  className="px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-lg shadow-teal-600/20 transition flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" /> Book Appointment
                </button>
              </div>

              {/* Trust Metrics */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100">
                <div>
                  <p className="text-2xl font-bold text-slate-900">120+</p>
                  <p className="text-xs text-slate-500 font-medium">Verified Specialists</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-teal-600">5,000+</p>
                  <p className="text-xs text-slate-500 font-medium">Concurrent Capacity</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-900">&lt; 2 sec</p>
                  <p className="text-xs text-slate-500 font-medium">AI Triage Response</p>
                </div>
              </div>
            </div>

            {/* Hero Interactive Preview Card */}
            <div className="lg:col-span-6">
              <div className="relative bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
                      <Activity className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">Unified Care Command Center</h3>
                      <p className="text-xs text-slate-500">Real-time Patient, Doctor & Admin Sync</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live System
                  </span>
                </div>

                {/* Mini Preview Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-teal-700 bg-teal-100/70 px-2 py-0.5 rounded-md">
                        Next Consultation
                      </span>
                      <Calendar className="w-4 h-4 text-slate-400" />
                    </div>
                    <p className="font-bold text-slate-900 text-sm">Dr. Priya Nair, MD</p>
                    <p className="text-xs text-slate-500">Cardiology • Dec 8, 10:00 AM</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-800 bg-blue-100 px-2 py-0.5 rounded-md">
                        AI NLP Triage
                      </span>
                      <Brain className="w-4 h-4 text-blue-700" />
                    </div>
                    <p className="font-bold text-slate-900 text-sm">Smart Symptom Analysis</p>
                    <p className="text-xs text-slate-600">Instant specialist routing & department match</p>
                  </div>
                </div>

                {/* Vitals & E-Prescription Strip */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-950 text-white flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-teal-300 font-medium">Encrypted Medical Vault</p>
                    <p className="text-sm font-bold mt-0.5">Lab Reports, ECGs & Digital Prescriptions</p>
                  </div>
                  <button
                    onClick={() => onQuickLogin('PATIENT')}
                    className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition"
                  >
                    Launch Live Demo →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTHCARE SERVICES */}
      <section id="services" className="py-20 bg-slate-50/70 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Clinical Specialties</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">Comprehensive Healthcare Services</h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Multi-specialty outpatient care, diagnostic lab integration, and AI-guided clinical triage across major medical departments.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Cardiology & Heart Care',
                desc: 'Preventive heart screenings, ECG/Echo reporting, hypertension management, and specialist consultations.',
                icon: HeartPulse,
                color: 'text-teal-600 bg-teal-50'
              },
              {
                title: 'Neurology & Spine',
                desc: 'Comprehensive evaluation for migraines, neuropathies, sleep disorders, and cognitive wellness.',
                icon: Brain,
                color: 'text-blue-700 bg-blue-50'
              },
              {
                title: 'Pediatrics & Child Health',
                desc: 'Growth tracking, immunization schedules, newborn care, and adolescent wellness consultations.',
                icon: Users,
                color: 'text-emerald-600 bg-emerald-50'
              },
              {
                title: 'General & Internal Medicine',
                desc: 'Primary care diagnostics, diabetes and metabolic care, fever clinics, and annual preventive checkups.',
                icon: Stethoscope,
                color: 'text-slate-800 bg-slate-100'
              },
              {
                title: 'Digital Diagnostics & Lab',
                desc: 'Instant PDF lab report uploads, metabolic panels, imaging summaries, and historical trend tracking.',
                icon: FileCheck,
                color: 'text-teal-700 bg-teal-50'
              },
              {
                title: 'AI Symptom Triage',
                desc: 'NLP-powered preliminary symptom checker guiding patients to the right medical department safely.',
                icon: Sparkles,
                color: 'text-indigo-700 bg-indigo-50'
              }
            ].map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs hover:shadow-md hover:border-teal-200 transition group"
                >
                  <div className={`w-12 h-12 rounded-xl ${svc.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{svc.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800">Seamless Patient Journey</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">How SmartCare Works</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Create Secure Account',
                desc: 'Register with email or Google OAuth with role-based JWT session protection.'
              },
              {
                step: '02',
                title: 'AI Check or Specialist Search',
                desc: 'Run a preliminary AI symptom check or filter verified doctors by specialty and city.'
              },
              {
                step: '03',
                title: 'Book Real-Time Slot',
                desc: 'Pick an open date and time slot with instant confirmation and email/in-app alerts.'
              },
              {
                step: '04',
                title: 'Access Records & Rx',
                desc: 'Download lab reports, view diagnosis notes, and follow automated medication reminders.'
              }
            ].map((item) => (
              <div key={item.step} className="relative p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-3xl font-black text-teal-600/25">{item.step}</span>
                <h3 className="text-base font-bold text-slate-900 mt-2">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DOCTORS */}
      <section id="doctors" className="py-20 bg-slate-50/70 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Verified Medical Board</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">Featured Specialists</h2>
            </div>
            <button
              onClick={() => onBookDoctor()}
              className="text-sm font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
            >
              View All Doctors <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.slice(0, 3).map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-lg transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl ${doc.avatarBg} text-white font-bold flex items-center justify-center text-base shrink-0`}>
                        {doc.name.split(' ')[1]?.[0] || 'D'}
                        {doc.name.split(' ')[2]?.[0] || 'R'}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-base">{doc.name}</h3>
                        <p className="text-xs font-semibold text-teal-600">{doc.specialization}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {doc.rating}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 mt-4 line-clamp-2 leading-relaxed">{doc.bio}</p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{doc.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span>{doc.experience} Years Experience • Verified License</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between pt-3 border-t border-slate-100">
                  <div>
                    <span className="text-[11px] text-slate-400 block">Consultation</span>
                    <span className="text-base font-bold text-slate-900">${doc.fee}</span>
                  </div>
                  <button
                    onClick={() => onBookDoctor(doc.id)}
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US & PLATFORM FEATURES */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Why Choose SmartCare</span>
              <h2 className="text-3xl font-bold text-slate-900 leading-tight">
                Enterprise Security Meets Effortless Clinical Care
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Engineered on a modern full-stack architecture with role-based access control, encrypted medical storage, and modular Flask AI triage services.
              </p>
              <button
                onClick={onOpenArchitecture}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
              >
                <Server className="w-4 h-4 text-teal-600" /> Inspect System Architecture & APIs
              </button>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {[
                {
                  title: 'Role-Based Access Control',
                  desc: 'Strict JWT authorization separating Patient, Doctor, and Administrator privileges.',
                  icon: Lock
                },
                {
                  title: 'Encrypted EHR & Lab Vault',
                  desc: 'Secure upload, indexing, and instant download of diagnostic PDFs and clinical notes.',
                  icon: ShieldCheck
                },
                {
                  title: 'Smart Prescription & Refills',
                  desc: 'Digital dosage schedules, missed-dose alerts, and one-click refill requests.',
                  icon: Pill
                },
                {
                  title: 'Real-Time Analytics & Audits',
                  desc: 'Interactive clinical trend charts for doctors and hospital activity reports for admins.',
                  icon: TrendingUp
                }
              ].map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <div key={i} className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">{feat.title}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden grid md:grid-cols-12">
            <div className="md:col-span-5 bg-gradient-to-br from-slate-900 via-blue-950 to-teal-900 text-white p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold">Get in Touch</h3>
                <p className="text-sm text-slate-300 mt-2">
                  Have questions about hospital onboarding, doctor credentialing, or patient support?
                </p>
                <div className="space-y-4 mt-8 text-sm">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-teal-400" />
                    <span>+91 (44) 4890-2200 (24/7 Clinical Desk)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-teal-400" />
                    <span>support@smartcare.health</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-4 h-4 text-teal-400" />
                    <span>HealthTech Innovation Tower, Chennai & Bengaluru</span>
                  </div>
                </div>
              </div>
              <div className="pt-8 text-xs text-teal-300">
                ISO 27001 & HIPAA-Aligned Infrastructure
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="md:col-span-7 p-8 space-y-4">
              <h4 className="font-bold text-slate-900 text-lg">Send Us a Message</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="e.g., Aarav Krishnan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="aarav@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Type</label>
                <select
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                >
                  <option value="Patient Support">Patient Appointment & Records Support</option>
                  <option value="Doctor Onboarding">Doctor Credential Verification</option>
                  <option value="Hospital Enterprise">Hospital / Clinic SaaS Integration</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
                <textarea
                  rows={3}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="How can our clinical support team assist you?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <HeartPulse className="w-5 h-5 text-teal-400" />
            <span className="text-white font-bold text-sm">SmartCare Health</span>
            <span>• Smart Healthcare Appointment & Medical Record Management System</span>
          </div>
          <div className="flex items-center gap-5">
            <button onClick={onOpenArchitecture} className="hover:text-teal-400 transition">
              API & Architecture Docs
            </button>
            <span>Privacy & HIPAA Policy</span>
            <span>© 2026 SmartCare Health</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// 2. AUTHENTICATION MODAL (LOGIN, REGISTER, GOOGLE OAUTH, RBAC)
// ============================================================================

function AuthModal({ mode: initialMode, defaultRole, onClose, onSuccess, onRegisterPatient, onRegisterDoctor }) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState(defaultRole);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    specialization: 'Cardiology',
    location: 'Chennai Metro Medical Center',
    licenseNumber: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('Email and password are required.'); return; }
    if (mode === 'login') {
      try {
        const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.email, password: form.password, role }) });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Login failed');
        onSuccess(data.user.role, { ...data.user, token: data.token });
      } catch (err) { setError(err.message || 'Could not connect to the server.'); }
      return;
    }
    if (!form.name) { setError('Full name is required for registration.'); return; }
    try {
      const response = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: form.name, email: form.email, password: form.password, role, phone: form.phone, specialization: form.specialization, location: form.location, licenseNumber: form.licenseNumber }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registration failed');
      if (role === 'DOCTOR') { setError('Your account is registered and awaiting admin verification. You can sign in after approval.'); return; }
      onSuccess(data.user.role, { ...data.user, token: data.token });
    } catch (err) { setError(err.message || 'Could not connect to the server.'); }
    return;

    if (role === 'PATIENT') {
      onRegisterPatient({
        id: `pat-${Date.now()}`,
        name: form.name,
        email: form.email,
        phone: form.phone || '+91 98000 11223',
        age: 30,
        gender: 'Not Specified',
        bloodGroup: 'O+',
        allergies: 'None Known',
        emergencyContact: 'Pending Update',
        address: 'Chennai, India',
        status: 'Active',
        registeredDate: '2026-12-05'
      });
    } else if (role === 'DOCTOR') {
      if (!form.licenseNumber) {
        setError('Medical Council Registration / License Number is required.');
        return;
      }
      onRegisterDoctor({
        id: `doc-${Date.now()}`,
        name: form.name.startsWith('Dr.') ? form.name : `Dr. ${form.name}`,
        email: form.email,
        specialization: form.specialization,
        department: `${form.specialization} Department`,
        location: form.location,
        experience: 5,
        rating: 5.0,
        reviews: 1,
        fee: 75,
        verified: false,
        status: 'Pending Verification',
        licenseNumber: form.licenseNumber,
        bio: `Specialist in ${form.specialization} committed to evidence-based patient care.`,
        education: 'MD / MS Specialist',
        availableDays: ['Mon', 'Wed', 'Fri'],
        slots: ['10:00 AM', '11:30 AM', '03:00 PM'],
        avatarBg: 'bg-teal-600'
      });
    } else {
      onSuccess('ADMIN');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {mode === 'login' ? 'Sign In to SmartCare' : 'Create Healthcare Account'}
            </h3>
            <p className="text-xs text-slate-500">JWT Authenticated • Role-Based Access</p>
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl mb-5">
          {['PATIENT', 'DOCTOR', 'ADMIN'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                role === r
                  ? 'bg-white text-teal-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={role === 'DOCTOR' ? 'Dr. Kavya Menon' : 'Karthik Subramanian'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder={
                role === 'PATIENT'
                  ? 'karthik.s@example.com'
                  : role === 'DOCTOR'
                  ? 'priya.nair@smartcare.health'
                  : 'admin@smartcare.health'
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            />
          </div>

          {mode === 'register' && role === 'DOCTOR' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Specialization</label>
                  <select
                    value={form.specialization}
                    onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Pediatrics</option>
                    <option>General Medicine</option>
                    <option>Dermatology</option>
                    <option>Orthopedics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Medical License #</label>
                  <input
                    type="text"
                    value={form.licenseNumber}
                    onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
                    placeholder="MCI-TN-90123"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-md transition"
          >
            {mode === 'login' ? `Sign In as ${role}` : `Register as ${role}`}
          </button>
        </form>

        {/* Google OAuth Button for Patient/Doctor */}
        <div className="mt-4">
          <div className="relative flex py-2 items-center">
            <div className="grow border-t border-slate-200" />
            <span className="shrink mx-3 text-[11px] uppercase text-slate-400 font-semibold">Or continue with</span>
            <div className="grow border-t border-slate-200" />
          </div>
          <button
            type="button"
            onClick={() => onSuccess(role)}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 transition"
          >
            <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-blue-600 via-emerald-500 to-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
              G
            </span>
            Continue with Google OAuth 2.0 ({role})
          </button>
        </div>

        <div className="mt-5 text-center text-xs text-slate-600">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('register')}
                className="text-teal-700 font-bold hover:underline"
              >
                Register Now
              </button>
            </>
          ) : (
            <>
              Already registered?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-teal-700 font-bold hover:underline"
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. AUTHENTICATED SHELL (RESPONSIVE SIDEBAR + TOP BAR)
// ============================================================================

function AuthenticatedLayout({
  currentUser,
  activeTab,
  setActiveTab,
  mobileMenuOpen,
  setMobileMenuOpen,
  onLogout,
  onSwitchRole,
  onOpenArchitecture,
  unreadCount,
  children
}) {
  // Exact 10-item Sidebar required for Patient, plus tailored sidebars for Doctor & Admin
  const patientNav = [
    { id: 'dashboard', label: '1. Dashboard', icon: Activity },
    { id: 'find-doctors', label: '2. Find Doctors', icon: Search },
    { id: 'book-appointment', label: '3. Book Appointment', icon: Calendar },
    { id: 'my-appointments', label: '4. My Appointments', icon: CalendarCheck },
    { id: 'medical-records', label: '5. Medical Records', icon: FileText },
    { id: 'ai-checker', label: '6. AI Symptom Checker', icon: Brain },
    { id: 'prescriptions', label: '7. Prescriptions', icon: Pill },
    { id: 'notifications', label: '8. Notifications', icon: Bell, badge: unreadCount },
    { id: 'profile', label: '9. My Profile', icon: User },
    { id: 'logout', label: '10. Logout', icon: LogOut, isLogout: true }
  ];

  const doctorNav = [
    { id: 'doc-dashboard', label: 'Analytics & Overview', icon: Activity },
    { id: 'doc-appointments', label: 'Appointments & Slots', icon: CalendarCheck },
    { id: 'doc-records', label: 'Patient EHR & Reports', icon: FileText },
    { id: 'doc-prescriptions', label: 'E-Prescriptions', icon: Pill },
    { id: 'doc-notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { id: 'doc-profile', label: 'Doctor Profile', icon: User },
    { id: 'logout', label: 'Logout', icon: LogOut, isLogout: true }
  ];

  const adminNav = [
    { id: 'admin-dashboard', label: 'Platform Analytics', icon: Activity },
    { id: 'admin-doctors', label: 'Doctor Verification', icon: UserCheck },
    { id: 'admin-patients', label: 'Patient Directory', icon: Users },
    { id: 'admin-appointments', label: 'All Appointments', icon: Calendar },
    { id: 'admin-logs', label: 'Security & Audit Logs', icon: ShieldCheck },
    { id: 'logout', label: 'Logout', icon: LogOut, isLogout: true }
  ];

  const navItems =
    currentUser.role === 'PATIENT'
      ? patientNav
      : currentUser.role === 'DOCTOR'
      ? doctorNav
      : adminNav;

  const handleNavClick = (item) => {
    if (item.isLogout) {
      onLogout();
      return;
    }
    setActiveTab(item.id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50/70 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 bg-white border-r border-slate-200/80 fixed inset-y-0 z-30">
        <div className="p-5 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-blue-900 text-white flex items-center justify-center shadow-sm">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-base block leading-tight">
              SmartCare<span className="text-teal-600">Health</span>
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
              {currentUser.role} PORTAL
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3.5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  item.isLogout
                    ? 'text-rose-600 hover:bg-rose-50 mt-4'
                    : isActive
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isActive ? 'bg-white text-teal-700' : 'bg-teal-100 text-teal-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Role Switcher Footer in Sidebar for Easy Evaluation */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/80 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Demo Role Switcher
          </p>
          <div className="grid grid-cols-3 gap-1">
            {['PATIENT', 'DOCTOR', 'ADMIN'].map((r) => (
              <button
                key={r}
                onClick={() => onSwitchRole(r)}
                className={`py-1.5 rounded-lg text-[10px] font-bold transition ${
                  currentUser.role === r
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col z-10 shadow-2xl">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HeartPulse className="w-6 h-6 text-teal-600" />
                <span className="font-bold text-slate-900">SmartCare Health</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                      item.isLogout
                        ? 'text-rose-600 hover:bg-rose-50'
                        : isActive
                        ? 'bg-teal-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-teal-100 text-teal-800">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 capitalize">
                {activeTab.replace(/^(doc-|admin-)/, '').replace('-', ' ')}
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Encrypted Session • {currentUser.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenArchitecture}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
            >
              <Code2 className="w-3.5 h-3.5 text-teal-600" /> Architecture & APIs
            </button>

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-teal-600 text-white font-bold text-xs flex items-center justify-center">
                {currentUser.name[0]}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-slate-900 leading-tight">{currentUser.name}</p>
                <p className="text-[10px] font-semibold text-teal-600">{currentUser.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Active Portal Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

// ============================================================================
// 4. PATIENT PORTAL (ALL 9 FUNCTIONAL VIEWS + LOGOUT)
// ============================================================================

function PatientPortal({
  activeTab,
  setActiveTab,
  currentUser,
  patient,
  setPatients,
  doctors,
  appointments,
  setAppointments,
  records,
  prescriptions,
  setPrescriptions,
  notifications,
  setNotifications,
  preselectedDoctorId,
  setPreselectedDoctorId,
  doctorFilterSpec,
  setDoctorFilterSpec,
  showToast,
  logActivity
}) {
  const myAppointments = appointments.filter((a) => a.patientId === patient.id);
  const myRecords = records.filter((r) => r.patientId === patient.id);
  const myPrescriptions = prescriptions.filter((rx) => rx.patientId === patient.id);
  const myNotifications = notifications.filter((n) => n.role === 'PATIENT');

  // Toggle Daily Medication Taken Status
  const toggleMedicineTaken = (rxId, medIndex) => {
    setPrescriptions((prev) =>
      prev.map((rx) => {
        if (rx.id !== rxId) return rx;
        const updatedMeds = rx.medicines.map((m, idx) =>
          idx === medIndex ? { ...m, takenToday: !m.takenToday, missedDoseAlert: false } : m
        );
        return { ...rx, medicines: updatedMeds };
      })
    );
    showToast('Medication adherence log updated!');
  };

  // Request Refill
  const handleRequestRefill = (rxId) => {
    setPrescriptions((prev) =>
      prev.map((rx) => (rx.id === rxId ? { ...rx, status: 'Refill Requested' } : rx))
    );
    showToast('Prescription refill request sent to your prescribing doctor.');
  };

  // --------------------------------------------------------------------------
  // VIEW 1: PATIENT DASHBOARD OVERVIEW
  // --------------------------------------------------------------------------
  if (activeTab === 'dashboard') {
    const upcoming = myAppointments.filter((a) => a.status === 'Confirmed' || a.status === 'Pending');
    const previous = myAppointments.filter((a) => a.status === 'Completed');

    return (
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Personal Health Command Center
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">Welcome back, {patient.name}</h2>
            <p className="text-sm text-slate-300 max-w-xl">
              Blood Group: <strong className="text-white">{patient.bloodGroup}</strong> • Allergies:{' '}
              <strong className="text-amber-300">{patient.allergies}</strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('ai-checker')}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-xs transition flex items-center gap-2"
            >
              <Brain className="w-4 h-4 text-teal-300" /> AI Symptom Check
            </button>
            <button
              onClick={() => setActiveTab('book-appointment')}
              className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Appointment
            </button>
          </div>
        </div>

        {/* Top Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Upcoming Visits</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{upcoming.length}</p>
            <span className="text-[11px] text-teal-600 font-medium">Next: {upcoming[0]?.date || 'None'}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Medical Records</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{myRecords.length}</p>
            <span className="text-[11px] text-blue-700 font-medium">Encrypted PDF/Lab Vault</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Active Prescriptions</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{myPrescriptions.length}</p>
            <span className="text-[11px] text-emerald-600 font-medium">Daily reminders active</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Unread Alerts</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {myNotifications.filter((n) => !n.read).length}
            </p>
            <span className="text-[11px] text-amber-600 font-medium">Appointment & Rx updates</span>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Column (8 cols): Appointments, Medication Reminders, Medical Records */}
          <div className="lg:col-span-8 space-y-6">
            {/* Upcoming & Previous Appointments */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5 text-teal-600" /> Upcoming & Recent Appointments
                </h3>
                <button
                  onClick={() => setActiveTab('my-appointments')}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Manage All →
                </button>
              </div>
              <div className="space-y-3">
                {myAppointments.slice(0, 3).map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{apt.doctorName}</span>
                        <span className="text-xs px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 font-medium">
                          {apt.specialization}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {apt.date} at {apt.time} • {apt.type}
                      </p>
                    </div>
                    <StatusBadge status={apt.status} />
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Medication Reminders */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Pill className="w-5 h-5 text-emerald-600" /> Today&apos;s Medication Reminders
                </h3>
                <button
                  onClick={() => setActiveTab('prescriptions')}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Full Schedule →
                </button>
              </div>
              <div className="space-y-3">
                {myPrescriptions.flatMap((rx) =>
                  rx.medicines.map((med, idx) => (
                    <div
                      key={`${rx.id}-${idx}`}
                      className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{med.name}</span>
                          {med.missedDoseAlert && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                              Missed Dose Alert
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {med.dosage} • {med.scheduleTime} ({med.frequency})
                        </p>
                      </div>
                      <button
                        onClick={() => toggleMedicineTaken(rx.id, idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 shrink-0 ${
                          med.takenToday
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-white border border-slate-200 text-slate-700 hover:border-teal-500'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {med.takenToday ? 'Taken' : 'Mark Taken'}
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent Medical Records */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-800" /> Recent Medical Records
                </h3>
                <button
                  onClick={() => setActiveTab('medical-records')}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Open Vault →
                </button>
              </div>
              <div className="space-y-3">
                {myRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-xl border border-slate-100 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-sm text-slate-900">{rec.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {rec.doctorName} • {rec.date} • {rec.fileSize}
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('medical-records')}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-700 text-xs font-semibold text-slate-700 transition"
                    >
                      View Report
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Profile Card, Available Doctors, Notifications */}
          <div className="lg:col-span-4 space-y-6">
            {/* Patient Profile Summary */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white font-bold text-lg flex items-center justify-center">
                  {patient.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{patient.name}</h4>
                  <p className="text-xs text-slate-500">ID: {patient.id.toUpperCase()} • {patient.age} yrs, {patient.gender}</p>
                </div>
              </div>
              <div className="py-3 space-y-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="font-medium text-slate-800">{patient.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Blood Group:</span>
                  <span className="font-bold text-rose-600">{patient.bloodGroup}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Emergency:</span>
                  <span className="font-medium text-slate-800 text-right">{patient.emergencyContact}</span>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('profile')}
                className="w-full mt-2 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition"
              >
                Edit Profile Details
              </button>
            </div>

            {/* Available Doctors Quick List */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-slate-900 text-sm">Available Doctors</h4>
                <button
                  onClick={() => setActiveTab('find-doctors')}
                  className="text-xs text-teal-600 font-semibold"
                >
                  See All
                </button>
              </div>
              <div className="space-y-3">
                {doctors.slice(0, 3).map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{doc.name}</p>
                      <p className="text-[11px] text-slate-500">{doc.specialization}</p>
                    </div>
                    <button
                      onClick={() => {
                        setPreselectedDoctorId(doc.id);
                        setActiveTab('book-appointment');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-700 text-[11px] font-semibold transition"
                    >
                      Book
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Notifications */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-slate-900 text-sm">Recent Notifications</h4>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className="text-xs text-teal-600 font-semibold"
                >
                  View All
                </button>
              </div>
              <div className="space-y-2.5">
                {myNotifications.slice(0, 3).map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-xl text-xs ${
                      n.read ? 'bg-slate-50 text-slate-600' : 'bg-teal-50/70 border border-teal-100 text-slate-800'
                    }`}
                  >
                    <p className="font-bold">{n.title}</p>
                    <p className="text-[11px] mt-0.5 opacity-90">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 2: FIND DOCTORS (SEARCH & MULTI-FILTER)
  // --------------------------------------------------------------------------
  if (activeTab === 'find-doctors') {
    return (
      <FindDoctorsView
        doctors={doctors}
        initialSpec={doctorFilterSpec}
        onSelectDoctor={(docId) => {
          setPreselectedDoctorId(docId);
          setActiveTab('book-appointment');
        }}
      />
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 3: BOOK APPOINTMENT (REAL-TIME SLOT PICKER)
  // --------------------------------------------------------------------------
  if (activeTab === 'book-appointment') {
    return (
      <BookAppointmentView
        doctors={doctors}
        patient={patient}
        appointments={appointments}
        preselectedDoctorId={preselectedDoctorId}
        onBook={(newApt) => {
          setAppointments((prev) => [newApt, ...prev]);
          setNotifications((prev) => [
            {
              id: `NOTIF-${Date.now()}`,
              role: 'PATIENT',
              type: 'Appointment Confirmation',
              title: `Appointment Requested: ${newApt.doctorName}`,
              message: `Scheduled for ${newApt.date} at ${newApt.time}. Email confirmation dispatched.`,
              time: 'Just now',
              read: false,
              emailSent: true
            },
            {
              id: `NOTIF-${Date.now() + 1}`,
              role: 'DOCTOR',
              type: 'Appointment Request',
              title: `New Booking: ${patient.name}`,
              message: `${newApt.date} at ${newApt.time} (${newApt.type})`,
              time: 'Just now',
              read: false,
              emailSent: true
            },
            ...prev
          ]);
          logActivity(patient.name, 'PATIENT', `Booked appointment ${newApt.id} with ${newApt.doctorName}`);
          showToast(`Appointment ${newApt.id} booked for ${newApt.date} at ${newApt.time}!`);
          setActiveTab('my-appointments');
        }}
      />
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 4: MY APPOINTMENTS (RESCHEDULE, CANCEL, STATUS FILTER)
  // --------------------------------------------------------------------------
  if (activeTab === 'my-appointments') {
    return (
      <MyAppointmentsView
        appointments={myAppointments}
        doctors={doctors}
        onUpdateStatus={(aptId, newStatus) => {
          setAppointments((prev) =>
            prev.map((a) => (a.id === aptId ? { ...a, status: newStatus } : a))
          );
          logActivity(patient.name, 'PATIENT', `Updated appointment ${aptId} status to ${newStatus}`);
          showToast(`Appointment ${aptId} marked as ${newStatus}.`);
        }}
        onReschedule={(aptId, newDate, newTime) => {
          setAppointments((prev) =>
            prev.map((a) =>
              a.id === aptId ? { ...a, date: newDate, time: newTime, status: 'Confirmed' } : a
            )
          );
          logActivity(patient.name, 'PATIENT', `Rescheduled appointment ${aptId} to ${newDate} ${newTime}`);
          showToast(`Appointment rescheduled to ${newDate} at ${newTime}.`);
        }}
        onBookNew={() => setActiveTab('book-appointment')}
      />
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 5: MEDICAL RECORDS (HISTORY, LABS, DOWNLOAD PREVIEW)
  // --------------------------------------------------------------------------
  if (activeTab === 'medical-records') {
    return (
      <MedicalRecordsView
        records={myRecords}
        prescriptions={myPrescriptions}
        showToast={showToast}
      />
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 6: AI SYMPTOM CHECKER (FLASK NLP SIMULATION + DISCLAIMER)
  // --------------------------------------------------------------------------
  if (activeTab === 'ai-checker') {
    return (
      <AISymptomCheckerView
        onBookSpecialist={(spec) => {
          setDoctorFilterSpec(spec);
          setActiveTab('find-doctors');
        }}
      />
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 7: PRESCRIPTIONS (DOSAGE, SCHEDULE, REFILLS, MISSED-DOSE ALERTS)
  // --------------------------------------------------------------------------
  if (activeTab === 'prescriptions') {
    return (
      <PrescriptionsView
        prescriptions={myPrescriptions}
        onToggleTaken={toggleMedicineTaken}
        onRequestRefill={handleRequestRefill}
      />
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 8: NOTIFICATIONS CENTER
  // --------------------------------------------------------------------------
  if (activeTab === 'notifications') {
    return (
      <NotificationsView
        notifications={myNotifications}
        onMarkRead={(id) =>
          setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
        }
        onMarkAllRead={() =>
          setNotifications((prev) =>
            prev.map((n) => (n.role === 'PATIENT' ? { ...n, read: true } : n))
          )
        }
      />
    );
  }

  // --------------------------------------------------------------------------
  // VIEW 9: MY PROFILE
  // --------------------------------------------------------------------------
  if (activeTab === 'profile') {
    return (
      <PatientProfileView
        patient={patient}
        onSave={(updated) => {
          setPatients((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
          showToast('Personal health profile saved securely.');
        }}
      />
    );
  }

  return null;
}

// ============================================================================
// PATIENT SUB-COMPONENTS
// ============================================================================

function FindDoctorsView({ doctors, initialSpec, onSelectDoctor }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [specFilter, setSpecFilter] = useState(initialSpec || 'All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [dayFilter, setDayFilter] = useState('All');
  const [selectedDocModal, setSelectedDocModal] = useState(null);

  const specializations = ['All', ...new Set(doctors.map((d) => d.specialization))];
  const locations = ['All', ...new Set(doctors.map((d) => d.location))];
  const days = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const filtered = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpec = specFilter === 'All' || doc.specialization === specFilter;
    const matchesLoc = locationFilter === 'All' || doc.location === locationFilter;
    const matchesDay = dayFilter === 'All' || doc.availableDays.includes(dayFilter);
    return matchesSearch && matchesSpec && matchesLoc && matchesDay;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search doctor name or specialty..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            />
          </div>
          <select
            value={specFilter}
            onChange={(e) => setSpecFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {specializations.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'All Specializations' : s}
              </option>
            ))}
          </select>
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {locations.map((l) => (
              <option key={l} value={l}>
                {l === 'All' ? 'All Clinic Locations' : l}
              </option>
            ))}
          </select>
          <select
            value={dayFilter}
            onChange={(e) => setDayFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {days.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'Any Available Day' : `Available: ${d}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl ${doc.avatarBg} text-white font-bold flex items-center justify-center`}>
                    {doc.name.split(' ')[1]?.[0] || 'D'}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{doc.name}</h3>
                    <p className="text-xs font-semibold text-teal-600">{doc.specialization}</p>
                    <p className="text-[11px] text-slate-400">{doc.education}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-xs font-bold">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {doc.rating}
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-3 line-clamp-2">{doc.bio}</p>

              <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{doc.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-teal-600" />
                  <span>Days: {doc.availableDays.join(', ')}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedDocModal(doc)}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
              >
                View Profile
              </button>
              <button
                onClick={() => onSelectDoctor(doc.id)}
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition"
              >
                Book Slot (${doc.fee})
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
          <p className="font-bold text-slate-800">No specialists match your current filters.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSpecFilter('All');
              setLocationFilter('All');
              setDayFilter('All');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Doctor Profile Detail Modal */}
      {selectedDocModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative">
            <button
              onClick={() => setSelectedDocModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl ${selectedDocModal.avatarBg} text-white font-bold text-xl flex items-center justify-center`}>
                {selectedDocModal.name.split(' ')[1]?.[0]}
              </div>
              <div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                  ✓ Verified Practitioner ({selectedDocModal.licenseNumber})
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{selectedDocModal.name}</h3>
                <p className="text-xs font-semibold text-teal-600">
                  {selectedDocModal.specialization} • {selectedDocModal.department}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">{selectedDocModal.bio}</p>
            <div className="mt-4 p-4 rounded-2xl bg-slate-50 space-y-2 text-xs">
              <p><strong>Qualification:</strong> {selectedDocModal.education}</p>
              <p><strong>Experience:</strong> {selectedDocModal.experience} Years</p>
              <p><strong>Hospital Location:</strong> {selectedDocModal.location}</p>
              <p><strong>Consultation Fee:</strong> ${selectedDocModal.fee}</p>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelectedDocModal(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const id = selectedDocModal.id;
                  setSelectedDocModal(null);
                  onSelectDoctor(id);
                }}
                className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-semibold"
              >
                Proceed to Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BookAppointmentView({ doctors, patient, appointments, preselectedDoctorId, onBook }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState(preselectedDoctorId || doctors[0]?.id);
  const [date, setDate] = useState('2026-12-11');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [visitType, setVisitType] = useState('In-Person Consultation');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const doctor = doctors.find((d) => d.id === selectedDoctorId) || doctors[0];

  // Real-time check for already booked slots on selected date & doctor
  const bookedSlotsForDate = appointments
    .filter(
      (a) =>
        a.doctorId === doctor.id &&
        a.date === date &&
        a.status !== 'Cancelled'
    )
    .map((a) => a.time);

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    setError('');
    if (!selectedSlot) {
      setError('Please select an available time slot.');
      return;
    }
    if (!reason.trim()) {
      setError('Please describe your reason for visit.');
      return;
    }

    onBook({
      id: `APT-${Math.floor(1050 + Math.random() * 899)}`,
      patientId: patient.id,
      patientName: patient.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      location: doctor.location,
      date,
      time: selectedSlot,
      type: visitType,
      reason,
      status: 'Pending'
    });
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
      <div className="border-b border-slate-100 pb-5 mb-6">
        <h2 className="text-xl font-bold text-slate-900">Book Clinical Appointment</h2>
        <p className="text-xs text-slate-500 mt-1">
          Real-time slot availability synchronized with {doctor.location}
        </p>
      </div>

      {error && (
        <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4" /> {error}
        </div>
      )}

      <form onSubmit={handleConfirmBooking} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Select Specialist</label>
            <select
              value={selectedDoctorId}
              onChange={(e) => {
                setSelectedDoctorId(e.target.value);
                setSelectedSlot('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-teal-500 outline-none"
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.specialization})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Appointment Date</label>
            <input
              type="date"
              value={date}
              min="2026-12-06"
              onChange={(e) => {
                setDate(e.target.value);
                setSelectedSlot('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            />
          </div>
        </div>

        {/* Real-Time Slot Grid */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-700">
              Available Time Slots ({doctor.slots.length - bookedSlotsForDate.length} open)
            </label>
            <span className="text-[11px] text-teal-600 font-medium">
              Working Days: {doctor.availableDays.join(', ')}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {doctor.slots.map((slot) => {
              const isTaken = bookedSlotsForDate.includes(slot);
              const isSelected = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isTaken}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                    isTaken
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed line-through'
                      : isSelected
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-teal-500'
                  }`}
                >
                  {slot} {isTaken ? '(Booked)' : ''}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Consultation Mode</label>
          <div className="grid grid-cols-2 gap-3">
            {['In-Person Consultation', 'Telehealth Video'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setVisitType(mode)}
                className={`py-2.5 px-4 rounded-xl border text-xs font-semibold transition ${
                  visitType === mode
                    ? 'bg-blue-50 border-blue-700 text-blue-900'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Symptoms / Reason for Consultation *
          </label>
          <textarea
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Briefly describe your symptoms, duration, or follow-up requirements..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
          />
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <div>
            <span className="text-xs text-slate-500 block">Estimated Consultation Fee</span>
            <span className="text-lg font-bold text-slate-900">${doctor.fee}.00</span>
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-md transition"
          >
            Confirm Appointment Booking
          </button>
        </div>
      </form>
    </div>
  );
}

function MyAppointmentsView({ appointments, doctors, onUpdateStatus, onReschedule, onBookNew }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [rescheduleModal, setRescheduleModal] = useState(null);
  const [newDate, setNewDate] = useState('2026-12-14');
  const [newTime, setNewTime] = useState('10:00 AM');

  const filtered =
    statusFilter === 'All'
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                statusFilter === st
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <button
          onClick={onBookNew}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> New Appointment
        </button>
      </div>

      <div className="space-y-4">
        {filtered.map((apt) => (
          <div
            key={apt.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-slate-400">{apt.id}</span>
                <h3 className="font-bold text-slate-900 text-base">{apt.doctorName}</h3>
                <span className="px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-700 text-xs font-semibold">
                  {apt.specialization}
                </span>
                <StatusBadge status={apt.status} />
              </div>
              <p className="text-xs text-slate-600">
                <strong>Schedule:</strong> {apt.date} at {apt.time} • <strong>Location:</strong> {apt.location}
              </p>
              <p className="text-xs text-slate-500">
                <strong>Reason:</strong> {apt.reason}
              </p>
            </div>

            {(apt.status === 'Pending' || apt.status === 'Confirmed') && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    setRescheduleModal(apt);
                    setNewDate(apt.date);
                    setNewTime(apt.time);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-semibold transition"
                >
                  Reschedule
                </button>
                <button
                  onClick={() => onUpdateStatus(apt.id, 'Cancelled')}
                  className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Reschedule Modal */}
      {rescheduleModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Reschedule {rescheduleModal.id}</h3>
            <p className="text-xs text-slate-500">With {rescheduleModal.doctorName}</p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">New Date</label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">New Time Slot</label>
              <select
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {(doctors.find((d) => d.id === rescheduleModal.doctorId)?.slots || [
                  '09:30 AM',
                  '11:00 AM',
                  '02:30 PM',
                  '04:00 PM'
                ]).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRescheduleModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onReschedule(rescheduleModal.id, newDate, newTime);
                  setRescheduleModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold"
              >
                Confirm New Slot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MedicalRecordsView({ records, showToast }) {
  const [previewRecord, setPreviewRecord] = useState(null);

  const handleDownloadDocument = (rec) => {
    const content = `SMARTCARE HEALTH - ENCRYPTED MEDICAL RECORD\n===========================================\nRecord ID: ${rec.id}\nDate: ${rec.date}\nPatient: ${rec.patientName}\nPractitioner: ${rec.doctorName} (${rec.department})\nTitle: ${rec.title}\nDiagnosis: ${rec.diagnosis}\nTreatment Plan: ${rec.treatment}\nVitals: BP ${rec.vitals?.bp} | HR ${rec.vitals?.hr} | SpO2 ${rec.vitals?.spo2}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${rec.id}_${rec.title.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded secure clinical document: ${rec.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-teal-700 shrink-0" />
          <div>
            <p className="text-sm font-bold text-slate-900">End-to-End Encrypted Medical Record Vault</p>
            <p className="text-xs text-slate-600">
              All laboratory panels, diagnostic imaging, and diagnosis histories are protected with role-based access control.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {records.map((rec) => (
          <div
            key={rec.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 text-xs font-bold">
                  {rec.recordType}
                </span>
                <span className="text-xs text-slate-400 font-mono">{rec.date}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-base mt-2">{rec.title}</h3>
              <p className="text-xs text-teal-700 font-semibold mt-0.5">
                {rec.doctorName} • {rec.department}
              </p>

              <div className="mt-4 p-3.5 rounded-xl bg-slate-50 space-y-2 text-xs">
                <p className="text-slate-800">
                  <strong>Diagnosis:</strong> {rec.diagnosis}
                </p>
                <p className="text-slate-600">
                  <strong>Treatment Plan:</strong> {rec.treatment}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 font-medium">{rec.fileSize}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPreviewRecord(rec)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" /> Inspect
                </button>
                <button
                  onClick={() => handleDownloadDocument(rec)}
                  className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Document Inspector Modal */}
      {previewRecord && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-mono text-teal-600 font-bold">{previewRecord.id}</span>
                <h3 className="text-lg font-bold text-slate-900">{previewRecord.title}</h3>
              </div>
              <button onClick={() => setPreviewRecord(null)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {Object.entries(previewRecord.vitals || {}).map(([k, v]) => (
                <div key={k} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] uppercase text-slate-400 font-bold block">{k}</span>
                  <span className="text-xs font-bold text-slate-900">{v}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <p><strong>Attending Physician:</strong> {previewRecord.doctorName}</p>
              <p><strong>Clinical Diagnosis:</strong> {previewRecord.diagnosis}</p>
              <p><strong>Recommended Treatment:</strong> {previewRecord.treatment}</p>
            </div>
            <div className="pt-3 flex justify-end gap-2">
              <button
                onClick={() => handleDownloadDocument(previewRecord)}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download Signed Copy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AISymptomCheckerView({ onBookSpecialist }) {
  const [selectedSymptoms, setSelectedSymptoms] = useState(['Persistent headache']);
  const [duration, setDuration] = useState('3 days');
  const [customText, setCustomText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const toggleSymptom = (sym) => {
    setSelectedSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (selectedSymptoms.length === 0 && !customText.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const analysis = analyzeSymptomsNLP({ selectedSymptoms, customText, duration });
      setResult(analysis);
      setLoading(false);
    }, 550); // Simulates sub-2-second Python Flask NLP inference
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Mandatory Medical Disclaimer Banner */}
      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <strong>IMPORTANT MEDICAL DISCLAIMER:</strong> This AI Symptom Checker (powered by our modular Python Flask Medical NLP service) provides <strong>preliminary health-related information only</strong> and does <strong>not</strong> constitute a formal medical diagnosis or replace consultation with a qualified healthcare professional. In case of a medical emergency, contact emergency services immediately.
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Symptom Input Form */}
        <form
          onSubmit={handleAnalyze}
          className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">AI Preliminary Symptom Triage</h2>
              <p className="text-xs text-slate-500">Python Flask NLP Inference Engine</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Select Common Symptoms
            </label>
            <div className="flex flex-wrap gap-2">
              {SYMPTOM_SUGGESTIONS.map((sym) => {
                const active = selectedSymptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleSymptom(sym)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                      active
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Symptom Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option>Less than 24 hours</option>
              <option>1 - 2 days</option>
              <option>3 days</option>
              <option>1 week</option>
              <option>More than 2 weeks</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Describe Your Health Concerns
            </label>
            <textarea
              rows={3}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="e.g., Throbbing headache behind eyes after screen work, mild sensitivity to light..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Running Medical NLP Analysis...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-teal-400" /> Analyze Symptoms
              </>
            )}
          </button>
        </form>

        {/* Analysis Output Panel */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="bg-white rounded-3xl border border-teal-200 p-6 shadow-md space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                    Preliminary AI Triage Result
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                    Recommended: {result.specialization}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-mono font-bold">
                  {result.latency}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-teal-50/80 border border-teal-100">
                  <span className="text-slate-500 block">Suggested Department</span>
                  <strong className="text-slate-900 text-sm">{result.department}</strong>
                </div>
                <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-100">
                  <span className="text-slate-500 block">Triage Priority</span>
                  <strong className="text-blue-900 text-sm">{result.urgency}</strong>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Possible Health-Related Explanations
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  {result.explanations.map((exp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <strong>Clinical Guidance:</strong> {result.recommendation}
              </div>

              <button
                onClick={() => onBookSpecialist(result.specialization)}
                className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs shadow-sm transition flex items-center justify-center gap-2"
              >
                Find & Book {result.specialization} Specialist <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="h-full bg-white rounded-3xl border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
                <Brain className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-slate-900">Ready for Symptom Assessment</h3>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Select or describe your symptoms on the left to receive preliminary explanations, department routing, and specialist recommendations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PrescriptionsView({ prescriptions, onToggleTaken, onRequestRefill }) {
  return (
    <div className="space-y-6">
      {prescriptions.map((rx) => (
        <div key={rx.id} className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
                  {rx.id}
                </span>
                <h3 className="font-bold text-slate-900 text-base">{rx.diagnosis}</h3>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Prescribed by <strong>{rx.doctorName}</strong> on {rx.dateIssued} • Refills Remaining:{' '}
                <strong>{rx.refillsRemaining}</strong>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <StatusBadge status={rx.status} />
              <button
                onClick={() => onRequestRefill(rx.id)}
                disabled={rx.status === 'Refill Requested'}
                className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-xs font-semibold transition"
              >
                {rx.status === 'Refill Requested' ? 'Refill Requested ✓' : 'Request Refill'}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {rx.medicines.map((med, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border ${
                  med.missedDoseAlert
                    ? 'bg-rose-50/60 border-rose-200'
                    : 'bg-slate-50/70 border-slate-200/70'
                } space-y-2.5`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{med.name}</h4>
                    <p className="text-xs text-teal-700 font-semibold">{med.dosage}</p>
                  </div>
                  {med.missedDoseAlert && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                      Missed-Dose Alert
                    </span>
                  )}
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <p><strong>Frequency:</strong> {med.frequency}</p>
                  <p><strong>Daily Reminder:</strong> {med.scheduleTime}</p>
                  <p><strong>Duration:</strong> {med.startDate} to {med.endDate}</p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => onToggleTaken(rx.id, idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
                      med.takenToday
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700 hover:border-teal-600'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {med.takenToday ? 'Dose Logged Today' : 'Confirm Dose Taken'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function NotificationsView({ notifications, onMarkRead, onMarkAllRead }) {
  const [filter, setFilter] = useState('All');
  const filtered =
    filter === 'All'
      ? notifications
      : filter === 'Unread'
      ? notifications.filter((n) => !n.read)
      : notifications.filter((n) => n.read);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {['All', 'Unread', 'Read'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
                filter === tab
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <button
          onClick={onMarkAllRead}
          className="text-xs font-semibold text-teal-700 hover:underline"
        >
          Mark All as Read
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-2xl border transition flex items-start justify-between gap-4 ${
              n.read
                ? 'bg-white border-slate-200/80'
                : 'bg-teal-50/60 border-teal-200 shadow-xs'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">
                  {n.type}
                </span>
                {n.emailSent && (
                  <span className="text-[10px] text-emerald-700 font-semibold">
                    ✓ Email Dispatched
                  </span>
                )}
                <span className="text-[11px] text-slate-400">{n.time}</span>
              </div>
              <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
              <p className="text-xs text-slate-600">{n.message}</p>
            </div>
            {!n.read && (
              <button
                onClick={() => onMarkRead(n.id)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-teal-700 shrink-0"
              >
                Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PatientProfileView({ patient, onSave }) {
  const [form, setForm] = useState(patient);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5"
    >
      <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
        <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white font-bold text-xl flex items-center justify-center">
          {form.name[0]}
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Personal & Emergency Health Profile</h2>
          <p className="text-xs text-slate-500">
            Shared securely with your authorized care providers during consultations
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Blood Group</label>
          <select
            value={form.bloodGroup}
            onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
              <option key={bg}>{bg}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Age</label>
          <input
            type="number"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Known Allergies</label>
        <input
          type="text"
          value={form.allergies}
          onChange={(e) => setForm({ ...form, allergies: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Emergency Contact</label>
        <input
          type="text"
          value={form.emergencyContact}
          onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Residential Address</label>
        <input
          type="text"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
        />
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition"
        >
          Save Profile Changes
        </button>
      </div>
    </form>
  );
}

// ============================================================================
// 5. DOCTOR PORTAL (ANALYTICS, SCHEDULE, EHR UPLOAD, E-PRESCRIPTIONS)
// ============================================================================

function DoctorPortal({
  activeTab,
  setActiveTab,
  doctor,
  setDoctors,
  patients,
  appointments,
  setAppointments,
  records,
  setRecords,
  prescriptions,
  setPrescriptions,
  notifications,
  setNotifications,
  showToast,
  logActivity
}) {
  const docAppointments = appointments.filter((a) => a.doctorId === doctor.id);
  const completedCount = docAppointments.filter((a) => a.status === 'Completed').length;
  const pendingCount = docAppointments.filter((a) => a.status === 'Pending').length;

  // Forms for uploading record & issuing prescription
  const [recordForm, setRecordForm] = useState({
    patientId: patients[0]?.id || 'pat-1',
    title: '',
    recordType: 'Diagnostic Lab Report',
    diagnosis: '',
    treatment: ''
  });

  const [rxForm, setRxForm] = useState({
    patientId: patients[0]?.id || 'pat-1',
    diagnosis: '',
    medName: '',
    dosage: '',
    frequency: 'Twice daily (Morning & Night)',
    scheduleTime: '09:00 AM & 09:00 PM',
    endDate: '2027-01-15'
  });

  const handleUpdateAppointment = (aptId, newStatus) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === aptId ? { ...a, status: newStatus } : a))
    );
    logActivity(doctor.name, 'DOCTOR', `Set appointment ${aptId} to ${newStatus}`);
    showToast(`Appointment ${aptId} updated to ${newStatus}.`);
  };

  const handleUploadRecord = (e) => {
    e.preventDefault();
    if (!recordForm.title || !recordForm.diagnosis) {
      showToast('Report title and clinical diagnosis are required.', 'error');
      return;
    }
    const targetPatient = patients.find((p) => p.id === recordForm.patientId) || patients[0];
    const newRec = {
      id: `REC-${Math.floor(8820 + Math.random() * 150)}`,
      patientId: targetPatient.id,
      patientName: targetPatient.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      department: doctor.specialization,
      date: '2026-12-05',
      title: recordForm.title,
      recordType: recordForm.recordType,
      diagnosis: recordForm.diagnosis,
      treatment: recordForm.treatment || 'Follow prescribed clinical guidance.',
      vitals: { bp: '122/80 mmHg', hr: '72 bpm', temp: '98.5°F', spo2: '99%' },
      fileSize: '1.1 MB • Encrypted PDF'
    };
    setRecords((prev) => [newRec, ...prev]);
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        role: 'PATIENT',
        type: 'Laboratory Result',
        title: `New Medical Record Uploaded by ${doctor.name}`,
        message: `${newRec.title} is now available in your Medical Records vault.`,
        time: 'Just now',
        read: false,
        emailSent: true
      },
      ...prev
    ]);
    logActivity(doctor.name, 'DOCTOR', `Uploaded encrypted record ${newRec.id} for ${targetPatient.name}`);
    showToast(`Medical report ${newRec.id} securely uploaded & shared with ${targetPatient.name}.`);
    setRecordForm({ ...recordForm, title: '', diagnosis: '', treatment: '' });
  };

  const handleIssuePrescription = (e) => {
    e.preventDefault();
    if (!rxForm.diagnosis || !rxForm.medName || !rxForm.dosage) {
      showToast('Diagnosis, medication name, and dosage are required.', 'error');
      return;
    }
    const targetPatient = patients.find((p) => p.id === rxForm.patientId) || patients[0];
    const newRx = {
      id: `RX-${Math.floor(510 + Math.random() * 400)}`,
      patientId: targetPatient.id,
      patientName: targetPatient.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      dateIssued: '2026-12-05',
      diagnosis: rxForm.diagnosis,
      status: 'Active',
      refillsRemaining: 2,
      medicines: [
        {
          name: rxForm.medName,
          dosage: rxForm.dosage,
          frequency: rxForm.frequency,
          scheduleTime: rxForm.scheduleTime,
          startDate: '2026-12-05',
          endDate: rxForm.endDate,
          takenToday: false,
          missedDoseAlert: false
        }
      ]
    };
    setPrescriptions((prev) => [newRx, ...prev]);
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        role: 'PATIENT',
        type: 'Prescription Update',
        title: `New Digital Prescription (${newRx.id})`,
        message: `${doctor.name} prescribed ${rxForm.medName} (${rxForm.dosage}).`,
        time: 'Just now',
        read: false,
        emailSent: true
      },
      ...prev
    ]);
    logActivity(doctor.name, 'DOCTOR', `Issued e-prescription ${newRx.id} to ${targetPatient.name}`);
    showToast(`Digital prescription ${newRx.id} issued to ${targetPatient.name}.`);
    setRxForm({ ...rxForm, diagnosis: '', medName: '', dosage: '' });
  };

  // --------------------------------------------------------------------------
  // DOCTOR ANALYTICS & OVERVIEW
  // --------------------------------------------------------------------------
  if (activeTab === 'doc-dashboard') {
    const monthlyTrend = [
      { month: 'Jul', patients: 42, outcomes: 94 },
      { month: 'Aug', patients: 51, outcomes: 95 },
      { month: 'Sep', patients: 48, outcomes: 96 },
      { month: 'Oct', patients: 64, outcomes: 97 },
      { month: 'Nov', patients: 72, outcomes: 96 },
      { month: 'Dec', patients: 79, outcomes: 98 }
    ];

    return (
      <div className="space-y-6">
        {/* Doctor Header Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl ${doctor.avatarBg} text-white font-bold text-xl flex items-center justify-center`}>
              {doctor.name.split(' ')[1]?.[0]}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{doctor.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  {doctor.verified ? '✓ Verified Specialist' : 'Pending Verification'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {doctor.specialization} • {doctor.location} • License: {doctor.licenseNumber}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('doc-records')}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              + Upload Report
            </button>
            <button
              onClick={() => setActiveTab('doc-prescriptions')}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold"
            >
              + Write E-Prescription
            </button>
          </div>
        </div>

        {/* 4 Doctor KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Total Patients Treated</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">356</p>
            <span className="text-[11px] text-emerald-600 font-semibold">+14% this month</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Total Appointments</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{docAppointments.length + 148}</p>
            <span className="text-[11px] text-teal-600 font-semibold">98.2% attendance rate</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Completed Consultations</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">{completedCount + 145}</p>
            <span className="text-[11px] text-slate-500">EHR notes finalized</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Pending Approvals</p>
            <p className="text-2xl font-bold text-amber-600 mt-1">{pendingCount}</p>
            <span className="text-[11px] text-slate-500">Requires slot confirmation</span>
          </div>
        </div>

        {/* Charts Row: Patient Trends & Treatment Outcome Summary */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-1">Monthly Patient Consultation Trends</h3>
            <p className="text-xs text-slate-500 mb-6">6-month outpatient & telehealth volume</p>
            <div className="h-48 flex items-end justify-between gap-3 pt-4 px-2">
              {monthlyTrend.map((item) => (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">{item.patients}</span>
                  <div className="w-full bg-slate-100 rounded-t-xl h-36 flex items-end overflow-hidden">
                    <div
                      style={{ height: `${(item.patients / 85) * 100}%` }}
                      className="w-full bg-gradient-to-t from-teal-600 to-teal-400 rounded-t-xl transition-all duration-500"
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{item.month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">Treatment Outcome Summaries</h3>
              <p className="text-xs text-slate-500 mb-5">Clinical recovery & follow-up adherence metrics</p>

              <div className="space-y-4">
                {[
                  { label: 'Target Blood Pressure / Lipid Control', pct: 91, color: 'bg-teal-600' },
                  { label: 'Medication Schedule Adherence', pct: 87, color: 'bg-blue-800' },
                  { label: 'Symptom Resolution on 1st Follow-Up', pct: 94, color: 'bg-emerald-600' }
                ].map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-700">{metric.label}</span>
                      <span className="font-bold text-slate-900">{metric.pct}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div style={{ width: `${metric.pct}%` }} className={`h-full ${metric.color} rounded-full`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-3.5 rounded-xl bg-emerald-50 border border-emerald-100 text-xs text-emerald-900">
              <strong>Peer Benchmark:</strong> Patient satisfaction score stands at <strong>{doctor.rating}/5.0</strong> across {doctor.reviews} verified consultations.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // DOCTOR APPOINTMENTS & AVAILABILITY MANAGER
  // --------------------------------------------------------------------------
  if (activeTab === 'doc-appointments') {
    const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const toggleAvailableDay = (day) => {
      const updatedDays = doctor.availableDays.includes(day)
        ? doctor.availableDays.filter((d) => d !== day)
        : [...doctor.availableDays, day];
      setDoctors((prev) =>
        prev.map((d) => (d.id === doctor.id ? { ...d, availableDays: updatedDays } : d))
      );
      showToast(`Updated weekly availability (${day})`);
    };

    return (
      <div className="space-y-6">
        {/* Availability Slot Configurator */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <h3 className="font-bold text-slate-900 text-base">Configure Weekly Availability</h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">
            Toggle active consultation days reflected in real-time to patients
          </p>
          <div className="flex flex-wrap gap-2.5">
            {allDays.map((day) => {
              const active = doctor.availableDays.includes(day);
              return (
                <button
                  key={day}
                  onClick={() => toggleAvailableDay(day)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                    active
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-slate-50 text-slate-500 border-slate-200'
                  }`}
                >
                  {active ? '✓ ' : ''}
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Patient Appointment Queue */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-base">Patient Appointment Queue</h3>
          {docAppointments.map((apt) => (
            <div
              key={apt.id}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-slate-400">{apt.id}</span>
                  <h4 className="font-bold text-slate-900 text-sm">{apt.patientName}</h4>
                  <StatusBadge status={apt.status} />
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>{apt.date} at {apt.time}</strong> ({apt.type}) • {apt.reason}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {apt.status === 'Pending' && (
                  <button
                    onClick={() => handleUpdateAppointment(apt.id, 'Confirmed')}
                    className="px-3.5 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-semibold"
                  >
                    Confirm Slot
                  </button>
                )}
                {(apt.status === 'Confirmed' || apt.status === 'Pending') && (
                  <>
                    <button
                      onClick={() => handleUpdateAppointment(apt.id, 'Completed')}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-900 text-white text-xs font-semibold"
                    >
                      Mark Completed
                    </button>
                    <button
                      onClick={() => handleUpdateAppointment(apt.id, 'Cancelled')}
                      className="px-3.5 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // DOCTOR EHR & MEDICAL REPORT UPLOAD
  // --------------------------------------------------------------------------
  if (activeTab === 'doc-records') {
    return (
      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleUploadRecord}
          className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4 h-fit"
        >
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Upload className="w-4 h-4 text-teal-600" /> Upload Medical / Lab Report
          </h3>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Authorized Patient</label>
            <select
              value={recordForm.patientId}
              onChange={(e) => setRecordForm({ ...recordForm, patientId: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.bloodGroup})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Report Title *</label>
            <input
              type="text"
              value={recordForm.title}
              onChange={(e) => setRecordForm({ ...recordForm, title: e.target.value })}
              placeholder="e.g., Lipid Profile & Cardiac Biomarkers"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Clinical Diagnosis *</label>
            <input
              type="text"
              value={recordForm.diagnosis}
              onChange={(e) => setRecordForm({ ...recordForm, diagnosis: e.target.value })}
              placeholder="e.g., Mild Hyperlipidemia; Normal Cardiac Troponin"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Treatment & Follow-Up Details</label>
            <textarea
              rows={3}
              value={recordForm.treatment}
              onChange={(e) => setRecordForm({ ...recordForm, treatment: e.target.value })}
              placeholder="Enter clinical notes, lifestyle directives, and follow-up timeline..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm transition"
          >
            Encrypt & Share Medical Document
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-bold text-slate-900 text-base">Authorized Patient Medical Records</h3>
          {records.map((rec) => (
            <div key={rec.id} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">{rec.title}</span>
                <span className="text-xs font-mono text-slate-400">{rec.date}</span>
              </div>
              <p className="text-xs text-teal-700 font-semibold">Patient: {rec.patientName}</p>
              <p className="text-xs text-slate-700"><strong>Diagnosis:</strong> {rec.diagnosis}</p>
              <p className="text-xs text-slate-600"><strong>Treatment:</strong> {rec.treatment}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // DOCTOR E-PRESCRIPTION CREATOR
  // --------------------------------------------------------------------------
  if (activeTab === 'doc-prescriptions') {
    return (
      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleIssuePrescription}
          className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4 h-fit"
        >
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Pill className="w-4 h-4 text-emerald-600" /> Issue Digital Prescription
          </h3>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Select Patient</label>
            <select
              value={rxForm.patientId}
              onChange={(e) => setRxForm({ ...rxForm, patientId: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Allergies: {p.allergies})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Clinical Indication / Diagnosis *</label>
            <input
              type="text"
              value={rxForm.diagnosis}
              onChange={(e) => setRxForm({ ...rxForm, diagnosis: e.target.value })}
              placeholder="e.g., Acute Viral Pharyngitis"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Medicine Name *</label>
              <input
                type="text"
                value={rxForm.medName}
                onChange={(e) => setRxForm({ ...rxForm, medName: e.target.value })}
                placeholder="e.g., Atorvastatin 10mg"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Dosage *</label>
              <input
                type="text"
                value={rxForm.dosage}
                onChange={(e) => setRxForm({ ...rxForm, dosage: e.target.value })}
                placeholder="e.g., 1 Tablet (10 mg)"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Frequency</label>
            <input
              type="text"
              value={rxForm.frequency}
              onChange={(e) => setRxForm({ ...rxForm, frequency: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition"
          >
            Sign & Send E-Prescription
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-bold text-slate-900 text-base">Recently Issued Prescriptions</h3>
          {prescriptions.map((rx) => (
            <div key={rx.id} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">
                  {rx.id} • {rx.patientName}
                </span>
                <StatusBadge status={rx.status} />
              </div>
              <p className="text-xs text-slate-600">Diagnosis: {rx.diagnosis}</p>
              <div className="pt-2 space-y-1">
                {rx.medicines.map((m, i) => (
                  <p key={i} className="text-xs font-medium text-teal-800 bg-teal-50/70 px-3 py-1.5 rounded-lg">
                    • {m.name} — {m.dosage} ({m.frequency})
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'doc-notifications') {
    return (
      <NotificationsView
        notifications={notifications.filter((n) => n.role === 'DOCTOR')}
        onMarkRead={(id) =>
          setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
        }
        onMarkAllRead={() =>
          setNotifications((prev) =>
            prev.map((n) => (n.role === 'DOCTOR' ? { ...n, read: true } : n))
          )
        }
      />
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
      <h3 className="text-lg font-bold text-slate-900">Practitioner Credentials & Profile</h3>
      <div className="grid sm:grid-cols-2 gap-4 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-50">
          <span className="text-slate-400 block">Name</span>
          <strong className="text-slate-900 text-sm">{doctor.name}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50">
          <span className="text-slate-400 block">Medical License</span>
          <strong className="text-teal-700 text-sm">{doctor.licenseNumber}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50">
          <span className="text-slate-400 block">Specialization</span>
          <strong className="text-slate-900 text-sm">{doctor.specialization}</strong>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50">
          <span className="text-slate-400 block">Clinic Location</span>
          <strong className="text-slate-900 text-sm">{doctor.location}</strong>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. ADMINISTRATOR PORTAL (ANALYTICS, DOCTOR VERIFICATION, AUDIT LOGS)
// ============================================================================

function AdminPortal({
  activeTab,
  setActiveTab,
  doctors,
  setDoctors,
  patients,
  setPatients,
  appointments,
  records,
  auditLogs,
  notifications,
  setNotifications,
  showToast,
  logActivity
}) {
  const handleVerifyDoctor = (docId, approve) => {
    setDoctors((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              verified: approve,
              status: approve ? 'Active' : 'Suspended'
            }
          : d
      )
    );
    const doc = doctors.find((d) => d.id === docId);
    logActivity(
      'System Admin',
      'ADMIN',
      `${approve ? 'Verified' : 'Suspended'} doctor account: ${doc?.name}`
    );
    showToast(
      approve
        ? `${doc?.name} verified and published to live booking directory.`
        : `${doc?.name} access suspended.`
    );
  };

  const handleExportReport = () => {
    const csv = [
      'Metric,Value',
      `Total Registered Patients,${patients.length + 1420}`,
      `Total Verified Doctors,${doctors.filter((d) => d.verified).length}`,
      `Total Platform Appointments,${appointments.length + 3890}`,
      `Encrypted EHR Documents,${records.length + 6410}`
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SmartCare_Hospital_Activity_Report_2026.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported Hospital Activity & Platform Usage CSV Report.');
  };

  // --------------------------------------------------------------------------
  // ADMIN ANALYTICS DASHBOARD
  // --------------------------------------------------------------------------
  if (activeTab === 'admin-dashboard') {
    const regTrends = [
      { label: 'Jul', patients: 180, doctors: 12 },
      { label: 'Aug', patients: 220, doctors: 15 },
      { label: 'Sep', patients: 265, doctors: 19 },
      { label: 'Oct', patients: 310, doctors: 22 },
      { label: 'Nov', patients: 390, doctors: 28 },
      { label: 'Dec', patients: 445, doctors: 31 }
    ];

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Hospital & SaaS Platform Analytics</h2>
            <p className="text-xs text-slate-500">
              Real-time infrastructure telemetry, registration trends & clinical compliance
            </p>
          </div>
          <button
            onClick={handleExportReport}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-teal-400" /> Generate Activity Report (CSV)
          </button>
        </div>

        {/* 4 Admin KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Total Registered Patients</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{1420 + patients.length}</p>
            <span className="text-[11px] text-emerald-600 font-semibold">+18.4% MoM growth</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Verified Doctors</p>
            <p className="text-2xl font-bold text-teal-600 mt-1">
              {doctors.filter((d) => d.verified).length} / {doctors.length}
            </p>
            <span className="text-[11px] text-amber-600 font-semibold">
              {doctors.filter((d) => !d.verified).length} pending credential check
            </span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Total Appointments</p>
            <p className="text-2xl font-bold text-blue-900 mt-1">{3890 + appointments.length}</p>
            <span className="text-[11px] text-slate-500">Across 4 hospital hubs</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Active Concurrent Users</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">1,284</p>
            <span className="text-[11px] text-slate-500">Target ceiling: 5,000 users</span>
          </div>
        </div>

        {/* Registration Trends & Department Usage */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm">User Registration Trends (H2 2026)</h3>
            <p className="text-xs text-slate-500 mb-6">Monthly patient onboarding velocity</p>
            <div className="h-48 flex items-end justify-between gap-3 pt-4 px-2">
              {regTrends.map((t) => (
                <div key={t.label} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">{t.patients}</span>
                  <div className="w-full bg-slate-100 rounded-t-xl h-36 flex items-end overflow-hidden">
                    <div
                      style={{ height: `${(t.patients / 460) * 100}%` }}
                      className="w-full bg-gradient-to-t from-blue-900 to-teal-500 rounded-t-xl"
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">Platform Usage & Department Share</h3>
            <div className="space-y-3.5 pt-2">
              {[
                { dept: 'Cardiology & Heart Institute', share: 34, color: 'bg-teal-600' },
                { dept: 'General & Internal Medicine', share: 29, color: 'bg-blue-800' },
                { dept: 'Neurosciences & Spine', share: 21, color: 'bg-emerald-600' },
                { dept: 'Pediatrics & Dermatology', share: 16, color: 'bg-slate-700' }
              ].map((d) => (
                <div key={d.dept} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-700">{d.dept}</span>
                    <span className="font-bold text-slate-900">{d.share}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div style={{ width: `${d.share}%` }} className={`h-full ${d.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // DOCTOR VERIFICATION & CREDENTIAL MANAGEMENT
  // --------------------------------------------------------------------------
  if (activeTab === 'admin-doctors') {
    return (
      <div className="space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <h3 className="font-bold text-slate-900 text-base mb-1">Practitioner Credential Verification</h3>
          <p className="text-xs text-slate-500 mb-5">
            Verify Medical Council registration numbers before enabling doctor profiles for patient bookings
          </p>

          <div className="space-y-3.5">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">{doc.name}</h4>
                    <span className="px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-700 text-xs font-semibold">
                      {doc.specialization}
                    </span>
                    <StatusBadge status={doc.verified ? 'Verified' : 'Pending Verification'} />
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    <strong>License:</strong> {doc.licenseNumber} • <strong>Qualification:</strong> {doc.education} • <strong>Hub:</strong> {doc.location}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!doc.verified ? (
                    <button
                      onClick={() => handleVerifyDoctor(doc.id, true)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <UserCheck className="w-4 h-4" /> Approve & Verify
                    </button>
                  ) : (
                    <button
                      onClick={() => handleVerifyDoctor(doc.id, false)}
                      className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <UserX className="w-4 h-4" /> Suspend Access
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // PATIENT ACCOUNT DIRECTORY
  // --------------------------------------------------------------------------
  if (activeTab === 'admin-patients') {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Registered Patient Accounts</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-3 px-3">Patient</th>
                <th className="py-3 px-3">Contact</th>
                <th className="py-3 px-3">Blood Group</th>
                <th className="py-3 px-3">Registered</th>
                <th className="py-3 px-3">Account Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patients.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-3 font-bold text-slate-900">{p.name}</td>
                  <td className="py-3.5 px-3 text-slate-600">{p.email} • {p.phone}</td>
                  <td className="py-3.5 px-3 font-bold text-rose-600">{p.bloodGroup}</td>
                  <td className="py-3.5 px-3 text-slate-500">{p.registeredDate}</td>
                  <td className="py-3.5 px-3">
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // ALL PLATFORM APPOINTMENTS
  // --------------------------------------------------------------------------
  if (activeTab === 'admin-appointments') {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-base">System-Wide Appointment Monitor</h3>
        <div className="space-y-3">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-mono font-bold text-slate-400 mr-2">{apt.id}</span>
                <strong className="text-slate-900">{apt.patientName}</strong> →{' '}
                <strong className="text-teal-700">{apt.doctorName}</strong> ({apt.specialization})
                <p className="text-slate-500 mt-0.5">{apt.date} at {apt.time} • {apt.location}</p>
              </div>
              <StatusBadge status={apt.status} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SECURITY & AUDIT LOGS
  // --------------------------------------------------------------------------
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Immutable Security & Compliance Audit Trail</h3>
          <p className="text-xs text-slate-500">Tracks JWT access events, EHR encryption operations, and RBAC changes</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
          AES-256 & TLS 1.3 Active
        </span>
      </div>
      <div className="space-y-2.5">
        {auditLogs.map((log) => (
          <div
            key={log.id}
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs"
          >
            <div>
              <span className="font-mono text-slate-400 mr-2">{log.id}</span>
              <strong className="text-slate-900">{log.actor}</strong>{' '}
              <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[10px] font-bold mx-1">
                {log.role}
              </span>
              <span className="text-slate-700">{log.action}</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">{log.timestamp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 7. FULL-STACK SYSTEM ARCHITECTURE & API BLUEPRINT MODAL
// ============================================================================

function ArchitectureBlueprintModal({ onClose }) {
  const [tab, setTab] = useState('structure');

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Full-Stack Architecture & Engineering Blueprint
              </h3>
              <p className="text-xs text-slate-500">
                React + Node/Express + MongoDB + Python Flask NLP + AWS Deployment Topology
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap gap-2 py-4 border-b border-slate-100 shrink-0">
          {[
            { id: 'structure', label: 'Project Folder Structure' },
            { id: 'backend', label: 'Node/Express & MongoDB Models' },
            { id: 'flask', label: 'Python Flask AI Symptom API' },
            { id: 'deployment', label: 'AWS Scale & QA (5,000+ Users)' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pt-4 text-xs space-y-4">
          {tab === 'structure' && (
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono">
                <p className="font-bold text-teal-700 mb-2">frontend/ (React + Tailwind)</p>
                <pre className="text-[11px] text-slate-700 leading-relaxed">
{`src/
├── components/
│   ├── Navbar.jsx
│   ├── StatusBadge.jsx
│   └── Charts.jsx
├── pages/
│   ├── LandingPage.jsx
│   └── AuthModal.jsx
├── layouts/
│   └── DashboardLayout.jsx
├── dashboard/
│   ├── PatientPortal.jsx
│   ├── DoctorPortal.jsx
│   └── AdminPortal.jsx
├── services/
│   ├── apiClient.js (Axios+JWT)
│   └── aiSymptomService.js
├── hooks/
│   └── useAuth.js
└── context/
    └── AuthContext.jsx`}
                </pre>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono">
                <p className="font-bold text-blue-800 mb-2">backend/ (Node + Express)</p>
                <pre className="text-[11px] text-slate-700 leading-relaxed">
{`server/
├── config/
│   ├── db.js (MongoDB Pool)
│   └── s3Client.js (AWS S3)
├── models/
│   ├── User.js
│   ├── Doctor.js
│   ├── Appointment.js
│   ├── MedicalRecord.js
│   └── Prescription.js
├── middleware/
│   ├── authJwt.js
│   ├── rbacGuard.js
│   └── validateInput.js
├── controllers/
│   ├── authController.js
│   ├── appointmentCtrl.js
│   └── recordController.js
└── routes/
    └── apiRoutes.js`}
                </pre>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono">
                <p className="font-bold text-emerald-700 mb-2">ai-service/ (Python Flask)</p>
                <pre className="text-[11px] text-slate-700 leading-relaxed">
{`flask_ai/
├── app.py
├── nlp_engine/
│   ├── symptom_classifier.py
│   └── medical_ontology.json
├── schemas/
│   └── triage_response.py
├── tests/
│   └── test_triage_api.py
└── requirements.txt`}
                </pre>
              </div>
            </div>
          )}

          {tab === 'backend' && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono overflow-x-auto">
                <p className="text-teal-400 font-bold mb-2">// Mongoose Schemas & JWT Role-Based Middleware (server/middleware/rbacGuard.js)</p>
                <pre className="text-[11px] leading-relaxed">
{`const jwt = require('jsonwebtoken');

// 1. Verify JWT Token & Attach Decoded User
exports.verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied. Missing JWT.' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired session token.' });
  }
};

// 2. Role-Based Authorization Guard ('PATIENT' | 'DOCTOR' | 'ADMIN')
exports.authorizeRoles = (...allowedRoles) => (req, res, next) => {
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ error: 'Forbidden: Insufficient role privileges.' });
  }
  next();
};

// 3. MongoDB Compound Index for Sub-10ms Slot Collision Prevention
// AppointmentSchema.index({ doctorId: 1, date: 1, timeSlot: 1 }, { unique: true });`}
                </pre>
              </div>
            </div>
          )}

          {tab === 'flask' && (
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono overflow-x-auto">
              <p className="text-emerald-400 font-bold mb-2"># Modular Python Flask Medical NLP Triage Microservice (flask_ai/app.py)</p>
              <pre className="text-[11px] leading-relaxed">
{`from flask import Flask, request, jsonify
from flask_cors import CORS
import time

app = Flask(__name__)
CORS(app)

@app.route('/api/v1/ai/symptom-check', methods=['POST'])
def analyze_symptoms():
    start_time = time.perf_counter()
    payload = request.get_json(force=True)
    symptoms = payload.get('symptoms', [])
    description = payload.get('description', '')
    duration = payload.get('duration', 'Unspecified')

    # Modular NLP inference hook (ClinicalBERT / BioLinkBERT / Rule-Ontology)
    triage_result = run_medical_nlp_pipeline(symptoms, description, duration)
    latency_ms = round((time.perf_counter() - start_time) * 1000, 2)

    return jsonify({
        "status": "success",
        "inference_time_ms": latency_ms,
        "recommended_specialization": triage_result["specialization"],
        "suggested_department": triage_result["department"],
        "preliminary_explanations": triage_result["explanations"],
        "disclaimer": "Preliminary AI guidance only. Does not replace professional medical diagnosis."
    }), 200`}
              </pre>
            </div>
          )}

          {tab === 'deployment' && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-teal-600" /> AWS Cloud Topology (5,000+ Users)
                </h4>
                <ul className="space-y-1.5 text-slate-600">
                  <li>• <strong>CloudFront + S3:</strong> Global CDN edge caching for React static assets & encrypted EHR PDF buckets (SSE-KMS).</li>
                  <li>• <strong>EC2 Auto Scaling + ALB:</strong> Stateless Node.js API cluster behind Application Load Balancer with Redis session/slot caching.</li>
                  <li>• <strong>MongoDB Atlas:</strong> Replica set with compound indexes on appointments, users, and prescriptions.</li>
                  <li>• <strong>Dedicated Flask Container:</strong> Warm-loaded NLP weights achieving &lt;450ms inference latency.</li>
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-800" /> Security & Automated QA (Jest & Cypress)
                </h4>
                <ul className="space-y-1.5 text-slate-600">
                  <li>• <strong>Password & Data Security:</strong> bcrypt (12 salt rounds), HTTP-only JWT refresh tokens, and AES-256 field encryption for sensitive diagnostics.</li>
                  <li>• <strong>Jest Unit & API Tests:</strong> Validates JWT middleware, RBAC route guards, and slot double-booking prevention.</li>
                  <li>• <strong>Cypress E2E Suite:</strong> Automated browser tests covering Patient registration, booking, AI symptom check, and Doctor e-prescription issuance.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// REUSABLE UI BADGE COMPONENT
// ============================================================================

function StatusBadge({ status }) {
  const styles = {
    Confirmed: 'bg-teal-50 text-teal-700 border-teal-200',
    Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Completed: 'bg-blue-50 text-blue-800 border-blue-200',
    Pending: 'bg-amber-50 text-amber-700 border-amber-200',
    'Pending Verification': 'bg-amber-50 text-amber-700 border-amber-200',
    'Refill Due': 'bg-amber-50 text-amber-800 border-amber-200',
    'Refill Requested': 'bg-blue-50 text-blue-800 border-blue-200',
    Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
    Suspended: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
        styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {status}
    </span>
  );
}