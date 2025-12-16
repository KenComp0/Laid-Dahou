import imgAbstract1 from "@assets/generated_images/abstract_organic_curves_in_burgundy_and_orange.png";
import imgAbstract2 from "@assets/generated_images/minimalist_typographic_texture_burgundy.png";
import imgAbstract3 from "@assets/generated_images/fluid_abstract_shapes_orange_and_cream.png";

// Fallback to existing images if generation hasn't happened yet in this specific run, 
// but we expect the tool to run in parallel. 
// For safety in the prompt context, I will assume the paths above will be valid after generation.

export const CONFIG = {
  name: "L'aid Dahou",
  role: "Industrial Maintenance Engineer",
  intro: "Expert in industrial maintenance, instrumentation, and electromechanical systems with extensive experience in production line installation and maintenance planning.",

  // Key focus areas in industrial maintenance
  projects: [
    {
      id: 1,
      title: "Industrial Maintenance",
      description: "Preventive and corrective maintenance planning for industrial equipment and machinery.",
      image: imgAbstract1, 
      video: "",
      category: "Maintenance"
    },
    {
      id: 2,
      title: "Instrumentation",
      description: "Installation and maintenance of industrial instrumentation systems.",
      image: imgAbstract3,
      video: "",
      category: "Technical"
    },
    {
      id: 3,
      title: "Production Lines",
      description: "Installation of new production lines and factory startup operations.",
      image: imgAbstract2,
      video: "",
      category: "Installation"
    }
  ],

  experience: [
    {
      company: "Food Manufacturing Company",
      role: "Electromechanical Technician",
      period: "Sep 2023 – Present",
      description: "Maintenance and operation of industrial equipment. Installation of new production lines and factory startup. Organized, planned and supervised maintenance work. Developed preventive and corrective maintenance schedules for various equipment, materials and machines. Boumerdès, Algeria."
    },
    {
      company: "Université Hassiba Ben Bouali, Chlef",
      role: "Temporary University Professor",
      period: "Sep 2019 – Present",
      description: "Teaching industrial maintenance and related technical subjects at the university level. Chlef, Algeria."
    },
    {
      company: "Plastafric",
      role: "Maintenance Technician",
      period: "Jun 2016 – Present",
      description: "Industrial maintenance operations and equipment troubleshooting. Blida, Algeria."
    },
    {
      company: "Teloise",
      role: "Industrial Electrician",
      period: "Sep 2014 – Aug 2015",
      description: "Industrial electrical maintenance and troubleshooting. Chlef, Algeria."
    },
    {
      company: "FAB",
      role: "Electrical Technician",
      period: "Sep 2013 – Aug 2014",
      description: "Electrical maintenance and installation work. Chlef, Algeria."
    }
  ],

  education: [
    {
      institution: "Institut de Maintenance et Sécurité Industrielle d'Oran",
      degree: "State Engineering Degree, Industrial Maintenance and Instrumentation",
      period: "2007 – 2013"
    }
  ],

  skills: [
    "Industrial Maintenance",
    "Industrial Electricity",
    "Instrumentation",
    "Electromechanical Systems",
    "Microsoft Office",
    "Customer Service",
    "Microsoft Excel",
    "Production Line Installation",
    "Maintenance Planning"
  ],

  contact: {
    email: "laid.dahou@example.com", // Placeholder - update with actual email if available
    linkedin: "https://www.linkedin.com/in/l-aid-dahou-5698b6178",
    location: "Ouad Sly, Algeria"
  },
  
  // Editorial Slider Content - Expertise Areas
  editorial: [
    {
      id: 1,
      title: "Industrial Maintenance",
      description: "Expertise in preventive and corrective maintenance of industrial equipment and machinery.",
      image: imgAbstract1
    },
    {
      id: 2,
      title: "Instrumentation Systems",
      description: "Specialized knowledge in installation and maintenance of industrial instrumentation.",
      image: imgAbstract3
    },
    {
      id: 3,
      title: "Production Optimization",
      description: "Experience in production line installation and factory startup operations.",
      image: imgAbstract2
    }
  ]
}
