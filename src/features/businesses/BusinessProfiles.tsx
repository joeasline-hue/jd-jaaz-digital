
import {
  Building2,
  Phone,
  MapPin,
  Globe,
  Star,
  Briefcase,
  Users,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react'

import './business-profiles.css'

const businessProfile = {
  name: 'ABC Digital Solutions',
  category: 'Digital Marketing Agency',
  description: 'Digital marketing and web development company.',
  status: 'Pending Verification',
}

const profileSections = [
  {
    title: 'Basic Business Information',
    icon: Building2,
    items: [
      ['Company Name', businessProfile.name],
      ['Business Category', businessProfile.category],
      ['Sub Category', 'Digital Marketing'],
      ['Business Description', businessProfile.description],
      ['Business Type', 'Service Provider'],
      ['Year Established', 'Not Available'],
      ['Company Size', 'Not Available'],
      ['Employee Count', 'Not Available'],
    ],
  },
  {
    title: 'Contact Information',
    icon: Phone,
    items: [
      ['Primary Phone', 'Not Available'],
      ['Alternate Phone', 'Not Available'],
      ['Email Address', 'Not Available'],
      ['Website', 'Not Available'],
      ['Contact Person', 'Not Available'],
      ['WhatsApp', 'Not Available'],
      ['Customer Support', 'Not Available'],
      ['Enquiry URL', 'Not Available'],
    ],
  },
  {
    title: 'Business Location',
    icon: MapPin,
    items: [
      ['Country', 'India'],
      ['State', 'Tamil Nadu'],
      ['City', 'Tiruchirappalli'],
      ['Locality', 'Not Available'],
      ['Full Address', 'Not Available'],
      ['Postal Code', 'Not Available'],
      ['Google Maps Link', 'Not Available'],
      ['Branches', 'Not Available'],
    ],
  },
  {
    title: 'Online Presence',
    icon: Globe,
    items: [
      ['Website', 'Not Available'],
      ['LinkedIn', 'Not Available'],
      ['Facebook', 'Not Available'],
      ['Instagram', 'Not Available'],
      ['YouTube', 'Not Available'],
      ['X / Twitter', 'Not Available'],
      ['Website Quality', 'Pending Verification'],
      ['Online Presence Summary', 'Pending Verification'],
    ],
  },
  {
    title: 'Business Reputation',
    icon: Star,
    items: [
      ['Google Rating', 'Not Available'],
      ['Google Reviews', 'Not Available'],
      ['Justdial Rating', 'Not Available'],
      ['IndiaMART Rating', 'Not Available'],
      ['Positive Feedback', 'Not Available'],
      ['Negative Feedback', 'Not Available'],
      ['Overall Reputation', 'Pending Verification'],
    ],
  },
  {
    title: 'Business Operations',
    icon: Briefcase,
    items: [
      ['Business Hours', 'Not Available'],
      ['Working Days', 'Not Available'],
      ['Business Status', 'Not Available'],
      ['Services Offered', 'Not Available'],
      ['Product Categories', 'Not Available'],
      ['Service Locations', 'Not Available'],
      ['Delivery / Shipping', 'Not Available'],
      ['Certifications', 'Not Available'],
    ],
  },
  {
    title: 'Company & Decision-Maker Information',
    icon: Users,
    items: [
      ['Founder', 'Not Available'],
      ['CEO / Managing Director', 'Not Available'],
      ['Owner / Director', 'Not Available'],
      ['Public Designation', 'Not Available'],
      ['Professional Profile', 'Not Available'],
      ['Company Registration', 'Not Available'],
      ['GST Verification', 'Pending Verification'],
      ['Other Public Verification', 'Pending Verification'],
    ],
  },
  {
    title: 'Business Opportunities for JD Team',
    icon: Lightbulb,
    items: [
      ['Website Improvement', 'Pending Analysis'],
      ['Social Media Management', 'Pending Analysis'],
      ['Digital Marketing', 'Pending Analysis'],
      ['SEO Opportunities', 'Pending Analysis'],
      ['Branding Opportunities', 'Pending Analysis'],
      ['Automation Opportunities', 'Pending Analysis'],
      ['CRM Requirements', 'Pending Analysis'],
      ['AI Integration', 'Pending Analysis'],
      ['Suggested JD Services', 'Pending Analysis'],
      ['Opportunity Reason', 'Pending Analysis'],
    ],
  },
  {
    title: 'Data Collection & Verification',
    icon: ShieldCheck,
    items: [
      ['Source Provider', 'Demo Data'],
      ['Source Platform', 'Frontend Demo'],
      ['Original Listing URL', 'Not Available'],
      ['Collection Date', 'Not Available'],
      ['Last Verified', 'Not Available'],
      ['Verification Status', businessProfile.status],
      ['Duplicate Status', 'Pending Verification'],
      ['Missing Information', 'Not Available'],
      ['Conflicting Information', 'Not Available'],
      ['Research Notes', 'Demo profile for frontend testing'],
    ],
  },
]

export default function BusinessProfiles() {
  return (
    <div className="business-profiles-page">

      {/* Page Header */}
      <div className="profile-header">
        <div>
          <h2>Business Profiles</h2>
          <p>
            View complete business information, research details,
            and verification records.
          </p>
        </div>

        <span className="profile-status">
          <ShieldCheck size={16} />
          {businessProfile.status}
        </span>
      </div>

      {/* Business Information */}
      <div className="profile-sections">
        {profileSections.map((section) => {
          const SectionIcon = section.icon

          return (
            <div className="profile-section" key={section.title}>

              <h3>
                <SectionIcon size={19} />
                {section.title}
              </h3>

              <div className="profile-fields">
                {section.items.map(([label, value]) => (
                  <div className="profile-field" key={label}>
                    <span>{label}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>

            </div>
          )
        })}
      </div>

      {/* Demo Disclaimer */}
      <p className="profile-disclaimer">
        Note: This is sample frontend data for demonstration.
        Actual business information and verification will be
        connected during backend integration.
      </p>

    </div>
  )
}
