
import { useState } from 'react'
import type { ElementType } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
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
  Pencil,
  Save,
  X,
  ArrowLeft,
} from 'lucide-react'

import type { Business } from '../../types/business'
import Button from '../../components/common/button/Button'
import './business-profiles.css'

interface ProfileSection {
  title: string
  icon: ElementType
  items: [string, string][]
}

const initialBusinessProfile = {
  name: 'ABC Digital Solutions',
  category: 'Digital Marketing Agency',
  description: 'Digital marketing and web development company.',
  status: 'Pending Verification',
}

function createProfileSections(
  business?: Business,
): ProfileSection[] {
  const name = business?.name ?? initialBusinessProfile.name
  const category = business?.category ?? initialBusinessProfile.category

  return [
    {
      title: 'Basic Business Information',
      icon: Building2,
      items: [
        ['Company Name', name],
        ['Business Category', category],
        ['Sub Category', 'Not Available'],
        ['Business Description', initialBusinessProfile.description],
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
        ['Primary Phone', business?.phone ?? 'Not Available'],
        ['Alternate Phone', 'Not Available'],
        ['Email Address', 'Not Available'],
        ['Website', business?.website ?? 'Not Available'],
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
        ['City', business?.city ?? 'Not Available'],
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
        ['Website', business?.website ?? 'Not Available'],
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
        ['Source Provider', business?.source ?? 'Demo Data'],
        ['Source Platform', 'Frontend Demo'],
        ['Original Listing URL', 'Not Available'],
        ['Collection Date', 'Not Available'],
        ['Last Verified', 'Not Available'],
        ['Verification Status', business?.status ?? initialBusinessProfile.status],
        ['Duplicate Status', 'Pending Verification'],
        ['Missing Information', 'Not Available'],
        ['Conflicting Information', 'Not Available'],
        ['Research Notes', 'Demo profile for frontend testing'],
      ],
    },
  ]
}

export default function BusinessProfiles() {
  const location = useLocation()
  const navigate = useNavigate()

  const selectedBusiness = location.state?.business as
    | Business
    | undefined

  const [sections, setSections] = useState<ProfileSection[]>(() =>
    createProfileSections(selectedBusiness),
  )

  const [isEditing, setIsEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const profileName =
    selectedBusiness?.name ?? initialBusinessProfile.name

  const profileCategory =
    selectedBusiness?.category ?? initialBusinessProfile.category

  const profileStatus =
    selectedBusiness?.status ?? initialBusinessProfile.status

  const updateField = (
    sectionIndex: number,
    itemIndex: number,
    newValue: string,
  ) => {
    setSections((current) =>
      current.map((section, sIndex) => {
        if (sIndex !== sectionIndex) return section

        return {
          ...section,
          items: section.items.map(
            (item, iIndex): [string, string] =>
              iIndex === itemIndex
                ? [item[0], newValue]
                : item,
          ),
        }
      }),
    )

    setSaved(false)
  }

  const handleCancel = () => {
    setSections(createProfileSections(selectedBusiness))
    setIsEditing(false)
    setSaved(false)
  }

  const handleSave = () => {
    setIsEditing(false)
    setSaved(true)
  }

  const sectionContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.06 },
    },
  }

  const sectionAnimation = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35 },
    },
  }

  return (
    <motion.div
      className="business-profiles-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <motion.div
        className="profile-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>{profileName}</h2>
          <p>{profileCategory}</p>
        </div>

        <div className="profile-header-actions">
          <span className="profile-status">
            <ShieldCheck size={16} />
            {profileStatus}
          </span>

          {!isEditing ? (
            <Button
              type="button"
              variant="primary"
              className="profile-action-btn"
              onClick={() => {
                setIsEditing(true)
                setSaved(false)
              }}
            >
              <Pencil size={16} />
              Edit Profile
            </Button>
          ) : (
            <>
              <Button
                type="button"
                variant="primary"
                className="profile-action-btn"
                onClick={handleSave}
              >
                <Save size={16} />
                Save Changes
              </Button>

              <Button
                type="button"
                variant="secondary"
                className="profile-cancel-btn"
                onClick={handleCancel}
              >
                <X size={16} />
                Cancel
              </Button>
            </>
          )}
        </div>
      </motion.div>

      {/* Back Button */}
      <Button
        type="button"
        variant="secondary"
        className="profile-back-btn"
        onClick={() => navigate('/all-businesses')}
      >
        <ArrowLeft size={16} />
        Back to All Businesses
      </Button>

      {/* Save Message */}
      <AnimatePresence>
        {saved && (
          <motion.div
            className="profile-save-message"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <ShieldCheck size={17} />
            Changes saved in the current frontend session.
          </motion.div>
        )}
      </AnimatePresence>

      {isEditing && (
        <div className="profile-edit-notice">
          <Pencil size={16} />
          Edit mode is active. Update fields and click Save Changes.
        </div>
      )}

      {/* Profile Sections */}
      <motion.div
        className="profile-sections"
        variants={sectionContainer}
        initial="hidden"
        animate="visible"
      >
        {sections.map((section, sectionIndex) => {
          const SectionIcon = section.icon

          return (
            <motion.div
              className="profile-section"
              key={section.title}
              variants={sectionAnimation}
              whileHover={{ y: -2 }}
            >
              <h3>
                <SectionIcon size={19} />
                {section.title}
              </h3>

              <div className="profile-fields">
                {section.items.map(([label, value], itemIndex) => (
                  <div className="profile-field" key={label}>
                    <span>{label}</span>

                    {isEditing ? (
                      <input
                        className="profile-edit-input"
                        value={value}
                        onChange={(event) =>
                          updateField(
                            sectionIndex,
                            itemIndex,
                            event.target.value,
                          )
                        }
                      />
                    ) : (
                      <span
                        className={
                          value === 'Not Available' ||
                          value === 'Pending Verification' ||
                          value === 'Pending Analysis'
                            ? 'profile-field-pending'
                            : ''
                        }
                      >
                        {value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <p className="profile-disclaimer">
        Note: This is sample frontend data. Changes are currently
        held in component state only and will not persist after
        refreshing the page. Backend integration will be added later.
      </p>
    </motion.div>
  )
}
