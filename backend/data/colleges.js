// Static seed data — used when MongoDB is not available
// Also used to seed the DB on first run via: node backend/data/seed.js

const colleges = [
  {
    slug: 'jntu-kakinada',
    college: 'JNTU Kakinada',
    location: 'Kakinada, East Godavari',
    state: 'Andhra Pradesh',
    type: 'State University',
    summary: 'Premier state technical university in AP with strong regional industry connections.',
    overall_placement_rate: 72,
    avg_package_lpa: 5.2,
    highest_package_lpa: 0.42,
    years: [
      { year: '2024', placed: 3100, total_eligible: 4300, avg_lpa: 5.2, highest_lpa: 0.42, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2023', placed: 2900, total_eligible: 4100, avg_lpa: 4.8, highest_lpa: 0.38, top_companies: ['HCL', 'CTS', 'Capgemini'] },
      { year: '2022', placed: 2600, total_eligible: 3900, avg_lpa: 4.3, highest_lpa: 0.35, top_companies: ['Tech Mahindra', 'Mphasis', 'Accenture'] },
      { year: '2021', placed: 2200, total_eligible: 3700, avg_lpa: 3.9, highest_lpa: 0.30, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2020', placed: 1900, total_eligible: 3500, avg_lpa: 3.4, highest_lpa: 0.25, top_companies: ['Wipro', 'HCL', 'Hexaware'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Infosys', 'HCL', 'CTS', 'Capgemini', 'Tech Mahindra'],
    insight: 'CSE and IT branches have the best placement prospects. Cloud and data certifications significantly boost outcomes.',
    website: 'https://www.jntuk.edu.in'
  },
  {
    slug: 'jntu-anantapur',
    college: 'JNTU Anantapur',
    location: 'Anantapur, Andhra Pradesh',
    state: 'Andhra Pradesh',
    type: 'State University',
    summary: 'State technical university serving the Rayalaseema region with growing IT and core placements.',
    overall_placement_rate: 65,
    avg_package_lpa: 4.5,
    highest_package_lpa: 0.36,
    years: [
      { year: '2024', placed: 1800, total_eligible: 2760, avg_lpa: 4.5, highest_lpa: 0.36, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2023', placed: 1650, total_eligible: 2600, avg_lpa: 4.1, highest_lpa: 0.32, top_companies: ['HCL', 'CTS', 'Cognizant'] },
      { year: '2022', placed: 1480, total_eligible: 2500, avg_lpa: 3.7, highest_lpa: 0.28, top_companies: ['Tech Mahindra', 'Hexaware', 'Mphasis'] },
      { year: '2021', placed: 1300, total_eligible: 2400, avg_lpa: 3.3, highest_lpa: 0.24, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2020', placed: 1100, total_eligible: 2300, avg_lpa: 3.0, highest_lpa: 0.20, top_companies: ['Wipro', 'HCL', 'Cognizant'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Infosys', 'HCL', 'CTS', 'Tech Mahindra', 'Hexaware'],
    insight: 'Students with AWS or full-stack certifications often land packages 40% higher than campus average.',
    website: 'https://www.jntua.ac.in'
  },
  {
    slug: 'gitam-university',
    college: 'GITAM University',
    location: 'Visakhapatnam, Andhra Pradesh',
    state: 'Andhra Pradesh',
    type: 'Deemed',
    summary: 'Well-known deemed university with strong placements in IT, pharma, and management sectors.',
    overall_placement_rate: 80,
    avg_package_lpa: 6.8,
    highest_package_lpa: 0.65,
    years: [
      { year: '2024', placed: 3200, total_eligible: 4000, avg_lpa: 6.8, highest_lpa: 0.65, top_companies: ['TCS', 'Wipro', 'Deloitte'] },
      { year: '2023', placed: 3000, total_eligible: 3800, avg_lpa: 6.2, highest_lpa: 0.58, top_companies: ['Infosys', 'HCL', 'Capgemini'] },
      { year: '2022', placed: 2700, total_eligible: 3600, avg_lpa: 5.6, highest_lpa: 0.52, top_companies: ['Accenture', 'IBM', 'CTS'] },
      { year: '2021', placed: 2400, total_eligible: 3400, avg_lpa: 5.0, highest_lpa: 0.44, top_companies: ['TCS', 'Wipro', 'Tech Mahindra'] },
      { year: '2020', placed: 2100, total_eligible: 3200, avg_lpa: 4.5, highest_lpa: 0.38, top_companies: ['Wipro', 'HCL', 'Infosys'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Deloitte', 'Infosys', 'HCL', 'Capgemini', 'Accenture'],
    insight: 'GITAM has strong pharma and biotech placements in addition to IT, ideal for life sciences students.',
    website: 'https://www.gitam.edu'
  },
  {
    slug: 'andhra-university',
    college: 'Andhra University',
    location: 'Visakhapatnam, Andhra Pradesh',
    state: 'Andhra Pradesh',
    type: 'State University',
    summary: 'One of the oldest universities in AP with wide-ranging programs and an active placement cell.',
    overall_placement_rate: 68,
    avg_package_lpa: 5.0,
    highest_package_lpa: 0.40,
    years: [
      { year: '2024', placed: 2400, total_eligible: 3520, avg_lpa: 5.0, highest_lpa: 0.40, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2023', placed: 2200, total_eligible: 3400, avg_lpa: 4.6, highest_lpa: 0.36, top_companies: ['HCL', 'CTS', 'Mphasis'] },
      { year: '2022', placed: 1950, total_eligible: 3200, avg_lpa: 4.1, highest_lpa: 0.30, top_companies: ['Tech Mahindra', 'Hexaware', 'Wipro'] },
      { year: '2021', placed: 1700, total_eligible: 3100, avg_lpa: 3.7, highest_lpa: 0.26, top_companies: ['TCS', 'Infosys', 'Capgemini'] },
      { year: '2020', placed: 1500, total_eligible: 3000, avg_lpa: 3.3, highest_lpa: 0.22, top_companies: ['Wipro', 'HCL', 'CTS'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Infosys', 'HCL', 'CTS', 'Mphasis', 'Tech Mahindra'],
    insight: 'Engineering students benefit from Vizag\'s growing IT corridor. Naval engineering also offers niche high-paying roles.',
    website: 'https://www.andhrauniversity.edu.in'
  },
  {
    slug: 'nit-andhra-pradesh',
    college: 'NIT Andhra Pradesh',
    location: 'Tadepalligudem, West Godavari',
    state: 'Andhra Pradesh',
    type: 'NIT (Central)',
    summary: 'A newer NIT in AP rapidly building its placement record with top national recruiters.',
    overall_placement_rate: 83,
    avg_package_lpa: 11.5,
    highest_package_lpa: 0.95,
    years: [
      { year: '2024', placed: 520, total_eligible: 626, avg_lpa: 11.5, highest_lpa: 0.95, top_companies: ['Microsoft', 'Amazon', 'Deloitte'] },
      { year: '2023', placed: 480, total_eligible: 590, avg_lpa: 10.2, highest_lpa: 0.80, top_companies: ['Google', 'Infosys', 'TCS'] },
      { year: '2022', placed: 430, total_eligible: 540, avg_lpa: 9.0, highest_lpa: 0.70, top_companies: ['Wipro', 'HCL', 'Capgemini'] },
      { year: '2021', placed: 370, total_eligible: 510, avg_lpa: 7.8, highest_lpa: 0.60, top_companies: ['TCS', 'Infosys', 'Accenture'] },
      { year: '2020', placed: 310, total_eligible: 480, avg_lpa: 6.5, highest_lpa: 0.50, top_companies: ['Wipro', 'CTS', 'Tech Mahindra'] }
    ],
    top_recruiters: ['Microsoft', 'Amazon', 'Google', 'Deloitte', 'Infosys', 'TCS', 'HCL'],
    insight: 'Though young, NIT AP is quickly gaining recognition. CSE and ECE students land packages comparable to older NITs.',
    website: 'https://www.nitandhra.ac.in'
  },
  {
    slug: 'vit-ap',
    college: 'VIT-AP University',
    location: 'Amaravati, Andhra Pradesh',
    state: 'Andhra Pradesh',
    type: 'Deemed',
    summary: 'VIT Group\'s AP campus with strong IT placements and a growing startup ecosystem.',
    overall_placement_rate: 82,
    avg_package_lpa: 7.2,
    highest_package_lpa: 0.72,
    years: [
      { year: '2024', placed: 2600, total_eligible: 3170, avg_lpa: 7.2, highest_lpa: 0.72, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2023', placed: 2400, total_eligible: 2980, avg_lpa: 6.6, highest_lpa: 0.65, top_companies: ['HCL', 'Cognizant', 'Capgemini'] },
      { year: '2022', placed: 2100, total_eligible: 2750, avg_lpa: 6.0, highest_lpa: 0.58, top_companies: ['Accenture', 'IBM', 'Mindtree'] },
      { year: '2021', placed: 1800, total_eligible: 2500, avg_lpa: 5.2, highest_lpa: 0.48, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2020', placed: 1500, total_eligible: 2300, avg_lpa: 4.8, highest_lpa: 0.40, top_companies: ['Wipro', 'HCL', 'CTS'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Infosys', 'HCL', 'Cognizant', 'Capgemini', 'Accenture'],
    insight: 'VIT-AP benefits from its parent VIT brand. In-house certification programs boost student placement outcomes.',
    website: 'https://vitap.ac.in'
  },
  {
    slug: 'kl-university',
    college: 'KL University (Koneru Lakshmaiah)',
    location: 'Guntur, Andhra Pradesh',
    state: 'Andhra Pradesh',
    type: 'Deemed',
    summary: 'One of AP\'s top deemed universities with strong placement infrastructure and industry tie-ups.',
    overall_placement_rate: 85,
    avg_package_lpa: 6.5,
    highest_package_lpa: 0.68,
    years: [
      { year: '2024', placed: 4200, total_eligible: 4940, avg_lpa: 6.5, highest_lpa: 0.68, top_companies: ['TCS', 'Wipro', 'Amazon'] },
      { year: '2023', placed: 3900, total_eligible: 4700, avg_lpa: 6.0, highest_lpa: 0.60, top_companies: ['Infosys', 'HCL', 'Deloitte'] },
      { year: '2022', placed: 3500, total_eligible: 4400, avg_lpa: 5.4, highest_lpa: 0.54, top_companies: ['Capgemini', 'Accenture', 'CTS'] },
      { year: '2021', placed: 3100, total_eligible: 4200, avg_lpa: 4.8, highest_lpa: 0.45, top_companies: ['TCS', 'Wipro', 'Tech Mahindra'] },
      { year: '2020', placed: 2700, total_eligible: 4000, avg_lpa: 4.3, highest_lpa: 0.38, top_companies: ['Wipro', 'Infosys', 'HCL'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Amazon', 'Infosys', 'HCL', 'Deloitte', 'Capgemini'],
    insight: 'KL University has one of the best placement cells in AP. The KLEF innovation hub attracts product-based companies.',
    website: 'https://www.kluniversity.in'
  },
  {
    slug: 'srm-ap',
    college: 'SRM University AP',
    location: 'Amaravati, Andhra Pradesh',
    state: 'Andhra Pradesh',
    type: 'Deemed',
    summary: 'Fast-growing campus of the SRM Group in AP\'s capital region with expanding placement drives.',
    overall_placement_rate: 79,
    avg_package_lpa: 6.8,
    highest_package_lpa: 0.62,
    years: [
      { year: '2024', placed: 1800, total_eligible: 2278, avg_lpa: 6.8, highest_lpa: 0.62, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2023', placed: 1600, total_eligible: 2100, avg_lpa: 6.2, highest_lpa: 0.55, top_companies: ['HCL', 'CTS', 'Capgemini'] },
      { year: '2022', placed: 1350, total_eligible: 1900, avg_lpa: 5.6, highest_lpa: 0.48, top_companies: ['Accenture', 'IBM', 'Mindtree'] },
      { year: '2021', placed: 1100, total_eligible: 1700, avg_lpa: 5.0, highest_lpa: 0.42, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2020', placed: 850, total_eligible: 1500, avg_lpa: 4.4, highest_lpa: 0.35, top_companies: ['Wipro', 'HCL', 'CTS'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Infosys', 'HCL', 'CTS', 'Capgemini', 'Accenture'],
    insight: 'SRM AP benefits from the SRM parent brand. Students who participate in hackathons see significantly better outcomes.',
    website: 'https://srmap.edu.in'
  },
  {
    slug: 'srkr-engineering',
    college: 'SRKR Engineering College',
    location: 'Bhimavaram, West Godavari',
    state: 'Andhra Pradesh',
    type: 'Private',
    summary: 'Reputed private engineering college in West Godavari known for consistent placement records.',
    overall_placement_rate: 74,
    avg_package_lpa: 4.8,
    highest_package_lpa: 0.38,
    years: [
      { year: '2024', placed: 820, total_eligible: 1108, avg_lpa: 4.8, highest_lpa: 0.38, top_companies: ['TCS', 'Wipro', 'Infosys'] },
      { year: '2023', placed: 780, total_eligible: 1060, avg_lpa: 4.4, highest_lpa: 0.34, top_companies: ['HCL', 'CTS', 'Mphasis'] },
      { year: '2022', placed: 700, total_eligible: 1000, avg_lpa: 4.0, highest_lpa: 0.30, top_companies: ['Tech Mahindra', 'Hexaware', 'Wipro'] },
      { year: '2021', placed: 620, total_eligible: 960, avg_lpa: 3.5, highest_lpa: 0.26, top_companies: ['TCS', 'Infosys', 'Capgemini'] },
      { year: '2020', placed: 550, total_eligible: 920, avg_lpa: 3.2, highest_lpa: 0.22, top_companies: ['Wipro', 'HCL', 'CTS'] }
    ],
    top_recruiters: ['TCS', 'Wipro', 'Infosys', 'HCL', 'CTS', 'Mphasis', 'Tech Mahindra'],
    insight: 'SRKR has a strong alumni network in the Gulf and US. Strong aptitude scores lead to consistent IT placements.',
    website: 'https://www.srkrec.ac.in'
  }
];

module.exports = colleges;
