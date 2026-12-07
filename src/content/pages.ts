import type { ContentSection, PublicLink } from '@/api/public/types'

export interface StaticPage {
  title: string
  subtitle?: string
  bannerPhoto?: string
  bannerLogo?: string
  intro?: string
  sections?: ContentSection[]
  links?: PublicLink[]
}

const link = (label: string, url: string): PublicLink => ({ label, url })
const section = (heading: string, ...paragraphs: string[]): ContentSection => ({
  heading,
  paragraphs,
})
export const departments = [
  { id: 'chair', label: 'Chair', email: 'chair@bulsca.co.uk' },
  { id: 'secretary', label: 'Secretary', email: 'secretary@bulsca.co.uk' },
  { id: 'treasurer', label: 'Treasurer', email: 'treasurer@bulsca.co.uk' },
  { id: 'development', label: 'Development Officer', email: 'clubdevelopment@bulsca.co.uk' },
  { id: 'recruitment', label: 'Recruitment Officer', email: 'clubrecruitment@bulsca.co.uk' },
  { id: 'data', label: 'Data Manager', email: 'data@bulsca.co.uk' },
  { id: 'championships', label: 'Championships Coordinator', email: 'championships@bulsca.co.uk' },
  { id: 'social', label: 'Communication Officer', email: 'social@bulsca.co.uk' },
  { id: 'welfare', label: 'Welfare Officer', email: 'welfare@bulsca.co.uk' },
  { id: 'league', label: 'League Team', email: 'league@bulsca.co.uk' },
  { id: 'judges', label: 'Judges Panel', email: 'bulscajudgespanel@bulsca.co.uk' },
]

const welfareMark = '/storage/photos/welfare2.svg'

export const pages: Record<string, StaticPage> = {
  home: { title: 'British Universities Lifesaving Clubs’ Association' },
  about: { title: 'About', subtitle: 'A tale as old as time...' },
  freshers: {
    title: 'Freshers',
    subtitle: 'Welcome to university lifesaving!',
    bannerPhoto: '/storage/photos/freshers/fresher_banner.jpeg',
  },
  involved: { title: 'Get Involved', subtitle: "You don't just have to compete!" },
  'create-club': { title: 'Create a Club', subtitle: 'Looking to form a club at your Uni?' },
  competitions: { title: 'Competitions', subtitle: 'At the heart of BULSCA' },
  welfare: { title: 'Welfare', bannerLogo: welfareMark },
  support: { title: 'Support and Reporting', bannerLogo: welfareMark },
  inclusion: { title: 'Inclusion and Accessibility', bannerLogo: welfareMark },
  contact: { title: 'Contact' },
  deletion: { title: 'Data Deletion' },
  forms: {
    title: 'Forms',
    subtitle: 'Beep boop...',
    links: [
      link(
        'Club Support Fund Application',
        'https://docs.google.com/forms/d/e/1FAIpQLSfJzTHAYDHY9tJ7vENXKWBeqGSP0Qg9CBjxF-CWAhUnx1uTJA/viewform',
      ),
    ],
  },
  privacy: {
    title: 'Privacy information',
    intro: 'Find information about internal accounts and contact BULSCA with data enquiries.',
    sections: [
      section(
        'Internal accounts',
        'The existing internal-login notice describes credentials being used for authentication and access control for volunteers and committee members. Contact the Data Manager for the applicable privacy information for your use of BULSCA services.',
      ),
      section(
        'Further information',
        'A complete updated public-site privacy notice was not present in the source material available for this migration. Please contact the Data Manager for current details.',
      ),
    ],
    links: [
      link('Contact the Data Manager', '/contact-form?department=data'),
      link('Request data deletion', '/data-deletion'),
    ],
  },
  cookies: {
    title: 'Cookie information',
    intro:
      'Current cookie-policy content is not available in the legacy source provided for this migration.',
    sections: [
      section(
        'Ask for current policy details',
        'Contact the Data Manager for current information about cookies and related services. This page does not invent or replace BULSCA policy.',
      ),
    ],
    links: [
      link('Contact the Data Manager', '/contact-form?department=data'),
      link('Privacy information', '/privacy-policy'),
    ],
  },
  terms: {
    title: 'Terms of service',
    intro:
      'Current terms-of-service content is not available in the legacy source provided for this migration.',
    sections: [
      section(
        'Further information',
        'Contact BULSCA for the terms that apply to the service you are using.',
      ),
    ],
    links: [link('Contact BULSCA', '/contact'), link('Privacy information', '/privacy-policy')],
  },
}
