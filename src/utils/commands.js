const commands = {
  help: {
    description: "Shows a list of available commands.",
    execute: () => [
      { type: "output", content: "Available commands:" },
      { type: "output", content: "-------------------" },
      ...Object.keys(commands).map((cmd) => ({
        type: "output",
        content: `  ${cmd.padEnd(12)} - ${commands[cmd].description}`,
      })),
    ],
  },
  about: {
    description: "Displays a short bio.",
    execute: () => [
      { type: "output", content: "About Me:" },
      { type: "output", content: "--------" },
      {
        type: "output",
        content:
          "I'm a passionate full-stack developer with over 2 years of experience specializing in React.js, Node.js, and AWS. I love creating elegant, high-performance solutions that are both scalable and robust.",
      },
      {
        type: "output",
        content:
          "My expertise includes optimizing system efficiency, integrating APIs, and enhancing system reliability to deliver secure applications that drive business success.",
      },
      {
        type: "output",
        content:
          "With a strong background in both front-end and back-end technologies, I enjoy building complete, user-friendly applications from the ground up.",
      },
      {
        type: "output",
        content:
          "When I'm not coding, you can find me exploring new tech, contributing to open-source, or enjoying a good cup of coffee.",
      },
    ],
  },
  skills: {
    description: "Displays technical skills.",
    execute: () => [
      { type: "output", content: "Skills:" },
      { type: "output", content: "-------" },
      {
        type: "output",
        content: "ReactJs, NextJs, NodeJs, Python, C++",
        style: { fontWeight: "bold" },
      },
      {
        type: "output",
        content: "HTML and CSS, GraphQL, Hasura",
        style: { fontWeight: "bold" },
      },
      {
        type: "output",
        content: "PostgreSQL, MongoDB",
        style: { fontWeight: "bold" },
      },
      {
        type: "output",
        content: "API Design Knowledge, Object Oriented, Problem Solving",
        style: { fontWeight: "bold" },
      },
      {
        type: "output",
        content: "Git & GitHub, Docker, AWS, DevOps, CI/CD",
        style: { fontWeight: "bold" },
      },
    ],
  },
  projects: {
    description: "Lists recent projects.",
    data: [
      {
        name: "Resource and Task Management System",
        desc: "High-performance system using Hasura and GraphQL with PostgreSQL role-based access control.",
        tech: "(Hasura, GraphQL, PostgreSQL, Next.js, Node.js)",
      },
      {
        name: "CashMere Dashboard",
        desc: "Data visualization dashboard providing enhanced insights across multiple locations.",
        tech: "(React.js, Real-time notifications)",
      },
      {
        name: "KSM - Kapila Supplier Management",
        desc: "Dynamic dashboard for competitive bidding and bulk query management system.",
        tech: "(Excel integration, Automated scripts, Next.js, Node.js, PostgreSQL, Hasura, GraphQL, Docker)",
      },
      {
        name: "KEMS - Expense Management System",
        desc: "Comprehensive expense management app with Docker services and proof attachments.",
        tech: "(Next.js, Node.js, Docker, PostgreSQL, AWS)",
      },
      {
        name: "FeedNeed App",
        desc: "User-friendly interface with various screens to boost user engagement.",
        tech: "(ReactNative, Mobile-responsive)",
      },
      {
        name: "movieFlicks",
        desc: "Movie streaming and recommendation platform.",
        tech: "(React.js, API integration, Firebase)",
      },
      {
        name: "protobots.ai",
        desc: "AI-powered chatbot, organisation management and automation platform.",
        tech: "(Svelte.js, AI/ML, API integration, AWS)",
      },
      {
        name: "2045",
        desc: "Multi marketing platform",
        tech: "(Node.js, microservices, React.js, AWS)",
      },
      {
        name: "readytech",
        desc: "Technology solutions and services platform.",
        tech: "(Next.js)",
      },
    ],
    execute: function () {
      let output = [
        { type: "output", content: "Projects:" },
        { type: "output", content: "---------" },
      ];

      this.data.forEach((p, i) => {
        output.push({
          type: "output",
          content: `${i + 1}. ${p.name}`,
          style: {
            color: "info.main",
            fontWeight: 600,
            marginBottom: "0.25rem",
          },
        });

        output.push({
          type: "output",
          content: `    ${p.desc}`,
          style: {
            marginLeft: "1rem",
            marginBottom: "0.5rem",
            color: "text.secondary",
          },
        });

        output.push({
          type: "output",
          content: `    ${p.tech}`,
          style: {
            marginLeft: "1rem",
            marginBottom: "1rem",
            fontWeight: "bold",
            color: "success.main",
          },
        });
      });

      return output;
    },
  },
  experience: {
    description: "Outlines work experience.",
    data: [
      {
        title: "Software Developer",
        company: "Anon Consultant",
        years: "Aug 2024 — Present",
        location: "Pune",
        summary: [
          "Deployed applications across QA, staging, and production using GitHub Actions and AWS services (Lambda, SQS, CloudFront, S3, App Runner, EC2, RDS), migrated databases from Azure to AWS RDS, and configured SSL certificates, IAM roles, and CloudWatch monitoring.",
          "Optimized backend performance reducing response time by 50%, improved database performance by 20% through query optimization, applied SOLID principles, and optimized React.js frontend achieving 25% reduction in load times through lazy loading and memoization.",
        ],
      },
      {
        title: "Software Developer",
        company: "Simplicity Projects",
        years: "Jan 2024 — Aug 2024",
        summary: [
          "Designed and implemented a high-performance resource and task management system using Hasura and GraphQL, improving data retrieval speed by 40% with PostgreSQL role-based access control, and developed responsive React.js frontend with real-time collaboration features.",
          "Deployed application on AWS EC2 with Docker containers and Nginx ensuring 99.9% uptime, integrated Amazon S3 for efficient image storage, implemented automated testing with Jest and Mocha, and set up CI/CD pipelines reducing errors and accelerating release cycles.",
        ],
      },
      {
        title: "Software Developer",
        company: "ONO (Dailykit)",
        years: "Jan 2023 — Jan 2024",
        summary: [
          "Developed server-side pagination, search, and filtering functionality optimizing data management efficiency by 30%, enhanced reports with real-time data fetching, and designed dashboards for CashMere improving operational efficiency by 20% with real-time notifications.",
          "Created dynamic dashboards for KSM enabling competitive bidding and bulk query uploads reducing manual work by 40%, developed user-friendly interfaces for FeedNeed achieving 15% increase in user retention, and implemented comprehensive expense management system with Docker services improving processing speed by 25%.",
        ],
      },
    ],
    execute: function () {
      let output = [
        { type: "output", content: "Work Experience:" },
        { type: "output", content: "----------------" },
      ];

      this.data.forEach((exp) => {
        output.push({
          type: "output",
          content: `${exp.title} at ${exp.company} (${exp.years})`,
          style: { color: "primary.main", fontWeight: 700 },
        });

        if (exp.location) {
          output.push({
            type: "output",
            content: exp.location,
            style: { color: "text.secondary", fontStyle: "italic" },
          });
        }

        exp.summary.forEach((point, index) => {
          output.push({
            type: "output",
            content: `${index + 1}. ${point}`,
            style: { marginLeft: "1rem", marginTop: "0.5rem" },
          });
        });

        output.push({ type: "output", content: "" });
      });

      return output;
    },
  },
  contact: {
    description: "Shows contact information.",
    data: {
      email: "deepaktewatia2000@gmail.com",
      linkedin: "linkedin.com/in/deepak-tewatia-72273b1b5",
      github: "github.com/deepak1-1",
      contact: "+918053247817",
    },
    execute: function () {
      return [
        { type: "output", content: "Contact Information:" },
        { type: "output", content: "--------------------" },
        {
          type: "output",
          content: `Email:      ${this.data.email}`,
          style: { fontWeight: "bold" },
        },
        {
          type: "output",
          content: `LinkedIn:   ${this.data.linkedin}`,
          style: { fontWeight: "bold" },
        },
        {
          type: "output",
          content: `GitHub:     ${this.data.github}`,
          style: { fontWeight: "bold" },
        },
        {
          type: "output",
          content: `Contact:    ${this.data.contact}`,
          style: { fontWeight: "bold" },
        },
      ];
    },
  },
  download: {
    description: "Download the resume as a PDF.",
    execute: () => {
      if (typeof window !== "undefined") {
        const filename = "Deepak's Resume.pdf";
        const link = document.createElement("a");
        link.href = encodeURI(`/${filename}`);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      return [
        { type: "output", content: "Download Resume:" },
        { type: "output", content: "----------------" },
        {
          type: "output",
          content:
            "Resume download started. If it didn't start, please try again or check your browser settings.",
        },
      ];
    },
  },
  clear: {
    description: "Clears the terminal screen.",
  },
};

export default commands;
