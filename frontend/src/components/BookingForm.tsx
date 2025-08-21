import { useState } from 'react';

interface BookingFormProps {
  onSubmit: (data: BookingFormData) => void;
  onCancel: () => void;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  companyName: string;
  companySize: string;
  industry: string;
}

const Input = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div>
    <label htmlFor={props.id} className="block text-sm font-medium text-gray-900">
      {label}
    </label>
    <input
      {...props}
      className="form-input mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
    />
  </div>
);

const Select = ({ label, options, ...props }: { 
  label: string; 
  options: string[];
} & React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div>
    <label htmlFor={props.id} className="block text-sm font-medium text-gray-900">
      {label}
    </label>
    <select
      {...props}
      className="form-select mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
    >
      <option value="">Select {label.toLowerCase()}</option>
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  </div>
);

export default function BookingForm({ onSubmit, onCancel }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    email: '',
    companyName: '',
    companySize: '',
    industry: '',
  });

  const companySizes = [
    '1-10',
    '11-50',
    '51-200',
    '201-500',
    '501-1000',
    '1000+',
  ];

  const industries = [
    'Technology',
    'Manufacturing',
    'Healthcare',
    'Financial Services',
    'Retail',
    'Education',
    'Other',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Full Name"
        id="fullName"
        name="fullName"
        type="text"
        required
        value={formData.fullName}
        onChange={handleChange}
      />

      <Input
        label="Email"
        id="email"
        name="email"
        type="email"
        required
        value={formData.email}
        onChange={handleChange}
      />

      <Input
        label="Company Name"
        id="companyName"
        name="companyName"
        type="text"
        required
        value={formData.companyName}
        onChange={handleChange}
      />

      <Select
        label="Company Size"
        id="companySize"
        name="companySize"
        required
        value={formData.companySize}
        onChange={handleChange}
        options={companySizes}
      />

      <Select
        label="Industry"
        id="industry"
        name="industry"
        required
        value={formData.industry}
        onChange={handleChange}
        options={industries}
      />

      <div className="mt-8 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md bg-white px-3.5 py-2 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Next
        </button>
      </div>
    </form>
  );
}
