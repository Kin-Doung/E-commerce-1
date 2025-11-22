// src/pages/Careers.jsx
import React, { useState } from 'react';

const Careers = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const jobOpenings = [
    {
      id: 1,
      title: "Frontend Developer",
      department: "Technology",
      type: "Full-time",
      location: "Remote",
      salary: "$70,000 - $90,000",
      description: "We are looking for a skilled Frontend Developer to join our team and help build amazing user experiences.",
      requirements: ["React", "JavaScript", "HTML/CSS", "TypeScript"],
      postedDate: "2024-01-15"
    },
    {
      id: 2,
      title: "Digital Marketing Specialist",
      department: "Marketing",
      type: "Full-time",
      location: "New York, NY",
      salary: "$55,000 - $75,000",
      description: "Join our marketing team to drive customer acquisition and brand awareness through digital channels.",
      requirements: ["SEO", "Social Media", "Google Analytics", "Content Creation"],
      postedDate: "2024-01-10"
    },
    {
      id: 3,
      title: "Customer Support Representative",
      department: "Customer Service",
      type: "Part-time",
      location: "Remote",
      salary: "$25 - $30/hour",
      description: "Provide exceptional customer service and support to our valued customers.",
      requirements: ["Communication", "Problem Solving", "CRM Software"],
      postedDate: "2024-01-12"
    },
    {
      id: 4,
      title: "UX/UI Designer",
      department: "Design",
      type: "Full-time",
      location: "San Francisco, CA",
      salary: "$80,000 - $100,000",
      description: "Create beautiful and intuitive user interfaces for our e-commerce platform.",
      requirements: ["Figma", "User Research", "Prototyping", "UI Design"],
      postedDate: "2024-01-08"
    }
  ];

  const departments = ['all', 'Technology', 'Marketing', 'Customer Service', 'Design'];

  const filteredJobs = selectedDepartment === 'all' 
    ? jobOpenings 
    : jobOpenings.filter(job => job.department === selectedDepartment);

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Join Our Team</h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Be part of our growing team and help us create amazing experiences for our customers.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="p-8 mb-12 bg-white rounded-lg shadow-md">
          <h2 className="mb-8 text-3xl font-bold text-center text-gray-900">Why Work With Us?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-indigo-100 rounded-full">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Competitive Salary</h3>
              <p className="text-gray-600">We offer competitive compensation packages and benefits.</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-indigo-100 rounded-full">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9a9 9 0 01-9-9m9 9c0 5-4 9-9 9s-9-4-9-9m9-9a9 9 0 00-9 9" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Flexible Work</h3>
              <p className="text-gray-600">Remote work options and flexible hours to suit your lifestyle.</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-indigo-100 rounded-full">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Growth Opportunities</h3>
              <p className="text-gray-600">Continuous learning and career advancement opportunities.</p>
            </div>
          </div>
        </div>

        {/* Job Openings */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Current Openings</h2>
            <select 
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="p-6 transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="px-3 py-1 text-sm text-blue-800 bg-blue-100 rounded-full">{job.department}</span>
                      <span className="px-3 py-1 text-sm text-green-800 bg-green-100 rounded-full">{job.type}</span>
                      <span className="px-3 py-1 text-sm text-purple-800 bg-purple-100 rounded-full">{job.location}</span>
                      <span className="px-3 py-1 text-sm text-yellow-800 bg-yellow-100 rounded-full">{job.salary}</span>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">Posted: {job.postedDate}</span>
                </div>
                
                <p className="mb-4 text-gray-700">{job.description}</p>
                
                <div className="mb-4">
                  <h4 className="mb-2 font-semibold text-gray-900">Requirements:</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req, index) => (
                      <span key={index} className="px-3 py-1 text-sm text-gray-700 bg-gray-100 rounded-full">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button className="px-6 py-2 text-white transition-colors bg-indigo-600 rounded-md hover:bg-indigo-700">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;