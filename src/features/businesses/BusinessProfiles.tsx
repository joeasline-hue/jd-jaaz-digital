
import { motion } from 'framer-motion'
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

const sectionContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const sectionAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
}

export default function BusinessProfiles() {
  return (
    <motion.div
      className="business-profiles-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Page Header */}
      <motion.div
        className="profile-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h2>Business Profiles</h2>
          <p>
            View complete business information, research details,
            and verification records.
          </p>
        </div>

        <motion.span
          className="profile-status"
          whileHover={{ scale: 1.04 }}
        >
          <ShieldCheck size={16} />
          {businessProfile.status}
        </motion.span>
      </motion.div>

      {/* Business Information */}
      <motion.div
        className="profile-sections"
        variants={sectionContainer}
        initial="hidden"
        animate="visible"
      >
        {profileSections.map((section) => {
          const SectionIcon = section.icon

          return (
            <motion.div
              className="profile-section"
              key={section.title}
              variants={sectionAnimation}
              whileHover={{
                y: -3,
                transition: { duration: 0.2 },
              }}
            >

              <h3>
                <motion.span
                  style={{ display: 'inline-flex' }}
                  whileHover={{ rotate: -6, scale: 1.1 }}
                >
                  <SectionIcon size={19} />
                </motion.span>

                {section.title}
              </h3>

              <div className="profile-fields">
                {section.items.map(([label, value], index) => (
                  <motion.div
                    className="profile-field"
                    key={label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.025,
                    }}
                  >
                    <span>{label}</span>
                    <span>{value}</span>
                  </motion.div>
                ))}
              </div>

            </motion.div>
          )
        })}
      </motion.div>

      {/* Demo Disclaimer */}
      <motion.p
        className="profile-disclaimer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        Note: This is sample frontend data for demonstration.
        Actual business information and verification will be
        connected during backend integration.
      </motion.p>

    </motion.div>
  )
}
