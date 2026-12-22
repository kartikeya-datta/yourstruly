"use client";

import React, { useEffect, useRef, useState } from "react";

const experiences = [
  {
    "title": "Senior Java Developer",
    "company": "Evolent",
    "duration": "Feb 2026 – Present",
    "publish": true,
    "description": "Designing and developing enterprise healthcare applications using Java 17, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, and Microservices architecture. Building secure RESTful and GraphQL APIs using Spring Security and developing responsive frontend applications with React.js and React Hooks. Implementing MongoDB data models, Redis caching, and asynchronous communication using Redis Pub/Sub. Supporting cloud-native deployments using AWS EC2, S3, Lambda, API Gateway, Amazon SQS, and CloudWatch. Automating CI/CD pipelines using Jenkins, Docker, and Kubernetes, and working with Spring AI, LLM integration, and Retrieval-Augmented Generation (RAG) for AI-enabled application solutions."
  },
  {
    "title": "Java Developer",
    "company": "Global Payments",
    "duration": "Jan 2025 – Feb 2026",
    "publish": true,
    "description": "Developed and maintained enterprise payment applications using Java, Spring Boot, Spring MVC, Hibernate, and Microservices architecture. Designed secure RESTful APIs and responsive frontend applications using Angular, JavaScript, HTML5, and CSS3. Implemented event-driven communication using Apache Kafka producers, consumers, and stream-processing pipelines. Utilized Google Cloud Platform services including Compute Engine, Cloud Storage, Pub/Sub, Bigtable, and Firestore. Automated application builds and deployments using GitHub Actions, Docker, Kubernetes, and Terraform. Optimized SQL and NoSQL database operations, implemented unit and integration testing using JUnit and Mockito, and monitored application performance using Dynatrace."
  },
  {
    "title": "Java Developer",
    "company": "Aarmec Technologies Pvt. Ltd.",
    "duration": "Jun 2020 – Jul 2023",
    "publish": true,
    "description": "Developed secure and scalable enterprise web applications using Java, Spring Boot, Spring Framework, Spring Security, and AngularJS. Designed RESTful APIs and implemented OAuth 2.0-based authentication and authorization. Developed distributed microservices using Spring Cloud, Apache Kafka, Docker, and Kubernetes. Utilized AWS EC2, S3, and Elastic Beanstalk for application deployment and integrated Elasticsearch for efficient data retrieval. Implemented Spring Batch workflows for data migration and large-scale data processing. Optimized Oracle SQL queries and MongoDB operations, maintained CI/CD pipelines using Jenkins and Bitbucket, and supported application monitoring and troubleshooting using Splunk, Datadog, and Spring Cloud Sleuth."
  }
];

const Career = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const visibleExperiences = experiences.filter(
    (experience) => experience.publish
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      {
        root: null,
        threshold: 0.1,
        rootMargin: "-100px 0px",
      }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && timelineRef.current) {
      timelineRef.current.style.maxHeight = "100%";
    }
  }, [isVisible]);

  return (
    <section
      id="Career"
      ref={sectionRef}
      className="flex flex-col items-center justify-center relative
      mx-auto mb-64 py-30 pt-16 md:pt-30 md:pb-30"
    >
      <div className="w-full max-w-6xl px-4">
        <h2
          className={`text-5xl md:text-7xl font-normal text-center
          mb-20 mt-12 bg-career-heading bg-clip-text text-transparent
          transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          My career <span className="font-light">&</span>
          <br />
          experience
        </h2>

        <div className="relative flex flex-col mx-auto">
          <div
            ref={timelineRef}
            className="absolute top-[-50px] left-0 sm:left-1/2
            w-[3px] h-full sm:transform sm:-translate-x-1/2
            timeline-gradient max-h-0 transition-[max-height]
            duration-1500 ease-in-out"
          >
            <div
              className={`absolute bottom-0 left-1/2 transform
              -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5
              rounded-full bg-secondary ${
                isVisible
                  ? "animate-timeline-pulse"
                  : "opacity-0"
              }`}
            />
          </div>

          {visibleExperiences.map((experience, index) => (
            <div
              key={experience.company}
              className={`flex flex-col sm:flex-row justify-between
              mb-12 md:mb-16 transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible
                  ? `${300 + index * 200}ms`
                  : "0ms",
              }}
            >
              <div
                className="flex justify-between w-full sm:w-[45%]
                lg:w-[40%] pl-[5%] sm:pl-0 gap-0 sm:gap-5 lg:gap-12"
              >
                <div>
                  <h4
                    className="text-2xl lg:text-3xl font-medium
                    leading-tight tracking-wide w-44 text-content"
                  >
                    {experience.title}
                  </h4>

                  <h5
                    className="text-lg font-normal tracking-wide
                    mt-2.5 text-secondary"
                  >
                    {experience.company}
                  </h5>
                </div>
                <h5 className="text-xl font-medium leading-10 text-content">
                  {experience.duration}
                </h5>
              </div>

              <p
                className="w-full sm:w-[45%] lg:w-[40%]
                text-base lg:text-lg font-light pl-[5%] sm:pl-0
                mt-2.5 sm:mt-0 text-content/80"
              >
                {experience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Career;
