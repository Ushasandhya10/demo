let foodCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    title: "Cheese Pizza",
    description: "Loaded with extra cheese",
    category: "Italian",
    price: 299,
    rating: 4.5,
    isVeg: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    title: "Veg Burger",
    description: "Crispy patty with veggies",
    category: "Fast Food",
    price: 179,
    rating: 4.3,
    isVeg: true
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1589308078059-fc09a5d4b1c1",
    title: "Chicken Biryani",
    description: "Spicy and flavorful",
    category: "Indian",
    price: 349,
    rating: 4.7,
    isVeg: false
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    title: "Pasta",
    description: "Creamy white sauce pasta",
    category: "Italian",
    price: 259,
    rating: 4.4,
    isVeg: true
  }
];
let productCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    title: "Smartphone",
    description: "128GB | 5G | AMOLED",
    brand: "Samsung",
    price: 28999,
    rating: 4.6,
    inStock: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    title: "Laptop",
    description: "16GB RAM | SSD",
    brand: "Dell",
    price: 68999,
    rating: 4.5,
    inStock: false
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones",
    description: "Noise Cancelling",
    brand: "Sony",
    price: 12999,
    rating: 4.4,
    inStock: true
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Smart Watch",
    description: "Fitness & Health Tracking",
    brand: "Apple",
    price: 41999,
    rating: 4.7,
    inStock: true
  }
];
let movieCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    title: "Inception",
    description: "Mind-bending sci-fi",
    genre: ["Sci-Fi", "Thriller"],
    releaseYear: 2010,
    rating: 8.8,
    duration: "2h 28m"
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
    title: "Avengers",
    description: "Superhero action",
    genre: ["Action", "Fantasy"],
    releaseYear: 2012,
    rating: 8.0,
    duration: "2h 23m"
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
    title: "Interstellar",
    description: "Space exploration drama",
    genre: ["Sci-Fi", "Drama"],
    releaseYear: 2014,
    rating: 8.6,
    duration: "2h 49m"
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
    title: "Joker",
    description: "Psychological thriller",
    genre: ["Crime", "Drama"],
    releaseYear: 2019,
    rating: 8.5,
    duration: "2h 2m"
  }
];
const footerData = {
  title: "Explore top skills and certifications",

  sections: [
    {
      heading: "In-demand Careers",
      links: [
        "Data Scientist",
        "Full Stack Web Developer",
        "Cloud Engineer",
        "Project Manager",
        "Game Developer",
        "All Career Accelerators"
      ]
    },
    {
      heading: "Web Development",
      links: [
        "Web Development",
        "JavaScript",
        "React JS",
        "Angular",
        "Java"
      ]
    },
    {
      heading: "IT Certifications",
      links: [
        "Amazon AWS",
        "AWS Certified Cloud Practitioner",
        "AZ-900: Microsoft Azure Fundamentals",
        "AWS Certified Solutions Architect - Associate",
        "Kubernetes"
      ]
    },
    {
      heading: "Leadership",
      links: [
        "Leadership",
        "Management Skills",
        "Project Management",
        "Personal Productivity",
        "Emotional Intelligence"
      ]
    },
    {
      heading: "Certifications by Skill",
      links: [
        "Cybersecurity Certification",
        "Project Management Certification",
        "Cloud Certification",
        "Data Analytics Certification",
        "HR Management Certification",
        "See all Certifications"
      ]
    },
    {
      heading: "Data Science",
      links: [
        "Data Science",
        "Python",
        "Machine Learning",
        "ChatGPT",
        "Deep Learning"
      ]
    },
    {
      heading: "Communication",
      links: [
        "Communication Skills",
        "Presentation Skills",
        "Public Speaking",
        "Writing",
        "PowerPoint"
      ]
    },
    {
      heading: "Business Analytics & Intelligence",
      links: [
        "Microsoft Excel",
        "SQL",
        "Microsoft Power BI",
        "Data Analysis",
        "Business Analysis"
      ]
    }
  ]
};

export {movieCards,footerData};