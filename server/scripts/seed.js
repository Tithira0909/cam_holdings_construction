const { sequelize, User, Project, ProjectImage } = require('../models');

const mockProjects = [
  {
    title: 'The Azure Residence',
    location: 'Colombo 07, Sri Lanka',
    category: 'Residential',
    status: 'completed',
    image: 'https://picsum.photos/seed/azure/1200/800',
    description: 'A luxury multi-story residential complex featuring sustainable design and premium finishes.',
    year: '2023',
    client: 'Private Investor',
    area: '45,000 sqft'
  },
  {
    title: 'Lumina Corporate Tower',
    location: 'Colombo 03, Sri Lanka',
    category: 'Commercial',
    status: 'ongoing',
    image: 'https://picsum.photos/seed/lumina/1200/800',
    description: 'State-of-the-art office spaces designed for the modern workforce with smart building technology.',
    year: '2024',
    client: 'Lumina Group',
    area: '120,000 sqft'
  },
  {
    title: 'Heritage Villa Restoration',
    location: 'Galle Fort, Sri Lanka',
    category: 'Renovation',
    status: 'completed',
    image: 'https://picsum.photos/seed/heritage/1200/800',
    description: 'Careful restoration of a colonial-era villa, preserving historical elements while adding modern luxury.',
    year: '2022',
    client: 'Boutique Hotels SL',
    area: '8,500 sqft'
  },
  {
    title: 'Zenith Penthouse',
    location: 'Kandy, Sri Lanka',
    category: 'Interior',
    status: 'completed',
    image: 'https://picsum.photos/seed/zenith/1200/800',
    description: 'Minimalist interior design for a high-end penthouse overlooking the Kandy Lake.',
    year: '2023',
    client: 'Private Client',
    area: '3,200 sqft'
  },
  {
    title: 'Emerald Bay Resort',
    location: 'Bentota, Sri Lanka',
    category: 'Commercial',
    status: 'ongoing',
    image: 'https://picsum.photos/seed/emerald/1200/800',
    description: 'A sprawling eco-friendly resort project focused on luxury tourism and environmental preservation.',
    year: '2025',
    client: 'Emerald Resorts',
    area: '250,000 sqft'
  },
  {
    title: 'Modernist Suburban Home',
    location: 'Battaramulla, Sri Lanka',
    category: 'Residential',
    status: 'completed',
    image: 'https://picsum.photos/seed/modernist/1200/800',
    description: 'A sleek, contemporary family home featuring open-plan living and indoor-outdoor integration.',
    year: '2023',
    client: 'Private Client',
    area: '5,500 sqft'
  }
];

const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true }); // Reset database
    console.log('Database synced');

    // Create Admin User
    await User.create({
      email: 'admin@camholdings.com',
      password_hash: 'password123', // Will be hashed by hooks
      role: 'admin',
    });
    console.log('Admin user created');

    // Create Projects
    for (const projectData of mockProjects) {
      const slug = projectData.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

      const project = await Project.create({
        title: projectData.title,
        slug: slug,
        location: projectData.location,
        category: projectData.category,
        status: projectData.status,
        short_description: projectData.description, // Map description to short_description
        full_description: projectData.description, // Use same description for full for now
        image: projectData.image, // Main image
        year: projectData.year,
        client: projectData.client,
        area: projectData.area,
        featured: Math.random() > 0.7, // Randomly feature some
        start_date: new Date(parseInt(projectData.year), 0, 1), // Approx start date
      });

      // Create an image entry for the gallery
      await ProjectImage.create({
        projectId: project.id,
        url: projectData.image,
        is_featured: true,
        sort_order: 0,
      });
    }
    console.log('Projects seeded');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
