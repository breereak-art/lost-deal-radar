import type { InputLead } from '../types';

export const demoLeads: InputLead[] = [
  {
    company: 'Northstar Dental',
    contact_name: 'Marcus Webb',
    contact_email: 'marcus@northstardental.com',
    title: 'Office Manager',
    website: 'https://northstardental.com',
    last_contacted: '2024-03-15',
    old_status: 'Closed - Lost',
    lost_reason: 'Too small — only one location, not worth the switching cost',
    old_notes: 'Wants to modernize but feels their practice is too small for enterprise software',
    product_context: 'Practice management software — multi-location scheduling, billing, patient portal'
  },
  {
    company: 'BrightPath Learning',
    contact_name: 'Sarah Chen',
    contact_email: 'sarah.chen@brightpathlearning.com',
    title: 'Director of Operations',
    website: 'https://brightpathlearning.com',
    last_contacted: '2024-08-22',
    old_status: 'Closed - Lost',
    lost_reason: 'No budget — raining year, not expanding tech stack',
    old_notes: 'Interested but Q4 budget frozen. Would revisit in January.',
    product_context: 'LMS and course authoring platform'
  },
  {
    company: 'Meridian Logistics',
    contact_name: 'James Okonkwo',
    contact_email: 'jokonkwo@meridianlogistics.com',
    title: 'VP of Technology',
    website: 'https://meridianlogistics.com',
    last_contacted: '2023-11-10',
    old_status: 'Closed - Lost',
    lost_reason: 'Already using competitor — 18-month contract signed',
    old_notes: 'Happy with current vendor. Contract up for renewal in 18 months.',
    product_context: 'Route optimization and fleet management'
  },
  {
    company: 'Cascade Brewing Co.',
    contact_name: 'Tom Rivera',
    contact_email: 'tom@cascadebrewing.com',
    title: 'Operations Director',
    website: 'https://cascadebrewing.com',
    last_contacted: '2024-05-03',
    old_status: 'Closed - Lost',
    lost_reason: 'Bad timing — in middle of expansion, no bandwidth for new tools',
    old_notes: 'Planning to open second location in 12 months. Will need better systems then.',
    product_context: 'Inventory and supply chain management'
  },
  {
    company: 'Summit Financial Group',
    contact_name: 'Lisa Park',
    contact_email: 'lpark@summitfg.com',
    title: 'Chief Operations Officer',
    website: 'https://summitfinancialgroup.com',
    last_contacted: '2024-01-18',
    old_status: 'Closed - Lost',
    lost_reason: 'No decision maker — need to bring in CFO and compliance team',
    old_notes: 'Promised to loop in leadership but went dark after initial call.',
    product_context: 'Compliance and document management'
  },
  {
    company: 'Blue Ridge Auto Care',
    contact_name: 'Mike Henderson',
    contact_email: 'mike@blueridgeautocare.com',
    title: 'Owner',
    website: 'https://blueridgeautocare.com',
    last_contacted: '2023-09-07',
    old_status: 'Closed - Lost',
    lost_reason: 'Missing feature — need API integrations we rely on',
    old_notes: 'Custom integrations with their DMS system are non-negotiable.',
    product_context: 'Shop management and customer communications'
  },
  {
    company: 'Evergreen Therapy',
    contact_name: 'Amy Foster',
    contact_email: 'amy@evergreentherapy.com',
    title: 'Practice Administrator',
    website: 'https://evergreentherapy.com',
    last_contacted: '2024-06-30',
    old_status: 'Closed - Lost',
    lost_reason: 'Contact changed jobs — left the practice',
    old_notes: 'Original champion no longer there. New admin unaware of previous evaluation.',
    product_context: 'Client intake and session scheduling'
  },
  {
    company: 'Forge Manufacturing',
    contact_name: 'Robert Kim',
    contact_email: 'rkim@forgemanufacturing.com',
    title: 'IT Manager',
    website: 'https://forgemanufacturing.com',
    last_contacted: '2023-07-25',
    old_status: 'Closed - Lost',
    lost_reason: 'Inactive company — company went through layoffs, put everything on hold',
    old_notes: 'Significant workforce reduction. No timeline for tech investments.',
    product_context: 'Production tracking and quality management'
  },
  {
    company: 'Uptown Eats Restaurant Group',
    contact_name: 'Diana Martinez',
    contact_email: 'diana@uptowneats.com',
    title: 'Regional Manager',
    website: 'https://uptowneats.com',
    last_contacted: '2024-02-14',
    old_status: 'Closed - Lost',
    lost_reason: 'Already using competitor — longtime HubSpot user',
    old_notes: 'Committed to HubSpot ecosystem. Not looking to switch.',
    product_context: 'CRM and marketing automation'
  },
  {
    company: 'Pinecrest Insurance',
    contact_name: 'Kevin Walsh',
    contact_email: 'kwalsh@pinecrestinsurance.com',
    title: 'Sales Operations Lead',
    website: 'https://pinecrestinsurance.com',
    last_contacted: '2024-04-19',
    old_status: 'Closed - Lost',
    lost_reason: 'Not enough urgency — status quo is fine for now',
    old_notes: 'Acknowledged our product was better but not enough to motivate change.',
    product_context: 'Sales engagement and pipeline management'
  },
  {
    company: 'Westside Medical Supply',
    contact_name: 'Jennifer Lee',
    contact_email: 'jlee@westsidemedical.com',
    title: 'Procurement Manager',
    website: 'https://westsidemedical.com',
    last_contacted: '2023-12-01',
    old_status: 'Closed - Lost',
    lost_reason: 'Contract locked — 2-year agreement with current vendor',
    old_notes: 'Early termination would incur significant penalties.',
    product_context: 'Procurement and vendor management'
  },
  {
    company: 'Crescent Architecture',
    contact_name: 'David Park',
    contact_email: 'dpark@crescentarchitecture.com',
    title: 'Managing Partner',
    website: 'https://crescentarchitecture.com',
    last_contacted: '2024-07-12',
    old_status: 'Closed - Lost',
    lost_reason: 'Too small — solo practice, no need for team collaboration tools',
    old_notes: 'Works alone. Our team features are overkill for a one-person firm.',
    product_context: 'Project management and client portal'
  }
];

// Hot lead for demo - the one we'll make obvious
export const hotLeadIndex = 0; // Northstar Dental
