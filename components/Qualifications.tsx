
"use client";

import { useState, useTransition, type ReactNode } from "react";
import TabButton from "./TabButton";
import SkillsGrid from "./skillgrid";

type TabId = "skills" | "education" | "certifications";

const headingStyle = `
  text-2xl font-semibold text-white transition-all duration-300
  group-hover:text-transparent group-hover:bg-gradient-to-r
  from-primary via-secondary to-tertiary bg-clip-text
`;

const descriptionStyle = `
  text-lg md:text-xl text-gray-300 transition-all duration-300
  group-hover:text-transparent group-hover:bg-gradient-to-r
  from-primary via-secondary to-tertiary bg-clip-text
`;

const certificateLinkStyle = `
  text-lg text-gray-300 transition-all duration-300
  hover:text-transparent hover:bg-gradient-to-r
  from-primary via-secondary to-tertiary bg-clip-text
`;

const education = [
  {
    degree: "Master of Science in Information Science",
    institution: "Northwest Missouri State University",
    location: "Maryville, Missouri, United States",
    url: "https://www.nwmissouri.edu/",
  },
  {
    degree: "Bachelor's Degree in Electrical Engineering",
    institution: "GLA University",
    location: "Mathura, Uttar Pradesh, India",
    url: "https://www.gla.ac.in/",
  },
  {
    degree: "High School",
    institution: "Bhaktivedanta Gurukula and International School",
    location: "Mathura, Uttar Pradesh, India",
    url: "https://bgis.org/",
  },
];

const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    description:
      "Cloud architecture, scalable infrastructure, high availability, security, and cost optimization using AWS services.",
  },
  {
    title: "Microsoft Certified: Azure Data Fundamentals",
    issuer: "Microsoft",
    description:
      "Relational and non-relational data, cloud-based data services, analytics, and Microsoft Azure data fundamentals.",
  },
  {
    title: "Machine Learning",
    issuer: "Coursera",
    url: "https://www.coursera.org/learn/machine-learning",
    description:
      "Fundamentals of machine learning, supervised and unsupervised learning, and advanced learning algorithms.",
    courses: [
      {
        name: "Supervised Learning",
        url: "https://www.coursera.org/account/accomplishments/verify/VGQ91M4FKYNK",
      },
      {
        name: "Advanced Learning Algorithms",
        url: "https://www.coursera.org/account/accomplishments/verify/XHZE71T2L3ET",
      },
      {
        name: "Unsupervised Learning",
        url: "https://www.coursera.org/account/accomplishments/verify/Y3JPA5Y2E2VB",
      },
    ],
  },
  {
    title: "Developing SQL Databases",
    issuer: "Coursera",
    url: "https://www.coursera.org/learn/intro-sql",
    description:
      "Create, manage, and query relational databases using SQL, with a focus on database design and data retrieval.",
  },
  {
    title: "Python Programming",
    issuer: "Coursera",
    url: "https://www.coursera.org/specializations/python",
    description:
      "Python programming fundamentals, data structures, web data access, and scripting.",
    courses: [
      {
        name: "Python Data Structures",
        url: "https://www.coursera.org/account/accomplishments/verify/TZDGUNWY87SY",
      },
      {
        name: "Web Access and Scripting",
        url: "https://www.coursera.org/account/accomplishments/verify/2H8XJ5J8C9XG",
      },
    ],
  },
];

const TAB_DATA: {
  title: string;
  id: TabId;
  content: ReactNode;
}[] = [
  {
    title: "Skills",
    id: "skills",
    content: <SkillsGrid />,
  },

  {
    title: "Education",
    id: "education",
    content: (
      <div className="flex flex-col gap-10">
        {education.map((item) => (
          <a
            key={item.degree}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center space-y-2 group transition duration-300"
          >
            <p className={headingStyle}>
              {item.degree}
            </p>

            <p className={descriptionStyle}>
              {item.institution}
            </p>

            <p className="text-sm text-gray-400">
              {item.location}
            </p>
          </a>
        ))}
      </div>
    ),
  },

  {
    title: "Certifications",
    id: "certifications",
    content: (
      <div className="flex flex-col gap-10">

        {certifications.map((certificate) => (
          <div
            key={certificate.title}
            className="text-center space-y-3 group"
          >

            {/* Certification Title */}
            {certificate.url ? (
              <a
                href={certificate.url}
                target="_blank"
                rel="noopener noreferrer"
                className={headingStyle}
              >
                {certificate.title}
              </a>
            ) : (
              <p className={headingStyle}>
                {certificate.title}
              </p>
            )}

            {/* Issuing Organization */}
            <p className={descriptionStyle}>
              {certificate.issuer}
            </p>

            {/* Certification Description */}
            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              {certificate.description}
            </p>

            {/* Individual Course Credentials */}
            {certificate.courses && (
              <div className="flex flex-wrap justify-center
              items-center gap-x-5 gap-y-2 pt-2">

                {certificate.courses.map((course) => (
                  <a
                    key={course.name}
                    href={course.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={certificateLinkStyle}
                  >
                    {course.name}
                  </a>
                ))}

              </div>
            )}

          </div>
        ))}

      </div>
    ),
  },
];

const Qualifications = () => {
  const [tab, setTab] = useState<TabId>("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id: TabId) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section
      id="Qualifications"
      className="text-white text-center"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center
      py-8 px-4 sm:py-16 xl:px-16">

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4">

          <TabButton
            selectTab={() => handleTabChange("education")}
            active={tab === "education"}
          >
            Education
          </TabButton>

          <TabButton
            selectTab={() => handleTabChange("skills")}
            active={tab === "skills"}
          >
            Skills
          </TabButton>

          <TabButton
            selectTab={() => handleTabChange("certifications")}
            active={tab === "certifications"}
          >
            Certifications
          </TabButton>

        </div>

        {/* Active Tab Content */}
        <div className="mt-10 w-full">
          {isPending ? (
            <p className="text-gray-400 animate-pulse">
              Loading...
            </p>
          ) : (
            TAB_DATA.find((item) => item.id === tab)?.content || null
          )}
        </div>

      </div>
    </section>
  );
};

export default Qualifications;
