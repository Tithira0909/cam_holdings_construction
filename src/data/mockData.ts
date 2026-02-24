export interface Project {
  id: string;
  title: string;
  location: string;
  category: 'Residential' | 'Commercial' | 'Renovation' | 'Interior';
  status: 'Ongoing' | 'Completed';
  image: string;
  description: string;
  year: string;
  client: string;
  area: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'The Azure Residence',
    location: 'Colombo 07, Sri Lanka',
    category: 'Residential',
    status: 'Completed',
    image: 'https://picsum.photos/seed/azure/1200/800',
    description: 'A luxury multi-story residential complex featuring sustainable design and premium finishes.',
    year: '2023',
    client: 'Private Investor',
    area: '45,000 sqft'
  },
  {
    id: '2',
    title: 'Lumina Corporate Tower',
    location: 'Colombo 03, Sri Lanka',
    category: 'Commercial',
    status: 'Ongoing',
    image: 'https://picsum.photos/seed/lumina/1200/800',
    description: 'State-of-the-art office spaces designed for the modern workforce with smart building technology.',
    year: '2024',
    client: 'Lumina Group',
    area: '120,000 sqft'
  },
  {
    id: '3',
    title: 'Heritage Villa Restoration',
    location: 'Galle Fort, Sri Lanka',
    category: 'Renovation',
    status: 'Completed',
    image: 'https://picsum.photos/seed/heritage/1200/800',
    description: 'Careful restoration of a colonial-era villa, preserving historical elements while adding modern luxury.',
    year: '2022',
    client: 'Boutique Hotels SL',
    area: '8,500 sqft'
  },
  {
    id: '4',
    title: 'Zenith Penthouse',
    location: 'Kandy, Sri Lanka',
    category: 'Interior',
    status: 'Completed',
    image: 'https://picsum.photos/seed/zenith/1200/800',
    description: 'Minimalist interior design for a high-end penthouse overlooking the Kandy Lake.',
    year: '2023',
    client: 'Private Client',
    area: '3,200 sqft'
  },
  {
    id: '5',
    title: 'Emerald Bay Resort',
    location: 'Bentota, Sri Lanka',
    category: 'Commercial',
    status: 'Ongoing',
    image: 'https://picsum.photos/seed/emerald/1200/800',
    description: 'A sprawling eco-friendly resort project focused on luxury tourism and environmental preservation.',
    year: '2025',
    client: 'Emerald Resorts',
    area: '250,000 sqft'
  },
  {
    id: '6',
    title: 'Modernist Suburban Home',
    location: 'Battaramulla, Sri Lanka',
    category: 'Residential',
    status: 'Completed',
    image: 'https://picsum.photos/seed/modernist/1200/800',
    description: 'A sleek, contemporary family home featuring open-plan living and indoor-outdoor integration.',
    year: '2023',
    client: 'Private Client',
    area: '5,500 sqft'
  }
];

export const stats = [
  { label: 'Projects Completed', value: 150, suffix: '+' },
  { label: 'Years Experience', value: 15, suffix: '' },
  { label: 'On-time Delivery', value: 98, suffix: '%' },
  { label: 'Repeat Clients', value: 85, suffix: '%' }
];

export const processSteps = [
  {
    id: 1,
    title: 'Consultation',
    description: 'We begin with an in-depth discussion to understand your vision, requirements, and budget.',
    icon: 'MessageSquare'
  },
  {
    id: 2,
    title: 'Design & Planning',
    description: 'Our architects and engineers create detailed plans and 3D visualizations for your approval.',
    icon: 'PenTool'
  },
  {
    id: 3,
    title: 'Permits & Approvals',
    description: 'We handle all the legal paperwork and obtain necessary approvals from local authorities.',
    icon: 'FileCheck'
  },
  {
    id: 4,
    title: 'Construction',
    description: 'Our expert team brings the design to life using premium materials and precision engineering.',
    icon: 'HardHat'
  },
  {
    id: 5,
    title: 'Quality Assurance',
    description: 'Rigorous inspections at every stage ensure the highest standards of safety and craftsmanship.',
    icon: 'ShieldCheck'
  },
  {
    id: 6,
    title: 'Handover',
    description: 'We deliver your completed project, ensuring every detail meets our luxury standards.',
    icon: 'Key'
  }
];
