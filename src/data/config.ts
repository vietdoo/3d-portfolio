const config = {
  title: "Do Quoc Viet | Software Engineer • Data Engineer",
  description: {
    long: "Explore the portfolio of Do Quoc Viet, a Software Engineer and Data Engineer at VNPT Group specializing in scalable backend systems, ETL pipelines, and big data solutions. From Spring Boot microservices to processing 100+ data sources, discover innovative projects that drive real impact.",
    short:
      "Do Quoc Viet - Software Engineer & Data Engineer building scalable systems and data pipelines that matter.",
  },
  keywords: [
    "Do Quoc Viet",
    "vietdoo",
    "portfolio",
    "Software Engineer",
    "Data Engineer",
    "VNPT Group",
    "ETL Pipeline",
    "Big Data",
    "Spring Boot",
    ".NET Core",
    "Python",
    "Hadoop",
    "Spark",
    "Docker",
    "AWS",
    "Backend Developer",
    "Microservices",
    "Machine Learning",
    "Data Science",
  ],
  author: "Do Quoc Viet",
  nickname: "vietdoo",
  email: "[email protected]",
  phone: "0862929923",
  location: "Ho Chi Minh City, Vietnam",
  site: "https://vietdoo.site",
  company: "VNPT Group",
  position: "Software Engineer",
  bio: "A passionate software engineer who specializes in building scalable backend systems and data solutions that drive meaningful impact.",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "https://linkedin.com/in/vietdoo/",
    instagram: "https://instagram.com/vietdoo.ig/",
    facebook: "https://facebook.com/vietdoo",
    github: "https://github.com/vietdoo",
    zalo: "https://zalo.me/0862929923",
  },
  stats: {
    yearsOfExperience: 4,
    projectsCompleted: 20,
    dataSourcesProcessed: 100,
    linesOfCode: "500K+",
  },
};
export { config };
