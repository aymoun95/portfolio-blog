# Aymen Ben Zlaquia - Comprehensive Profile Dataset

## Section 1: Professional Summary & Objectives

### Q: Who is Aymen Ben Zlaquia?
**A:** Aymen Ben Zlaquia is an innovative Software Engineer based in Germany with a proven track record of delivering high-quality, scalable solutions. He features a strong focus on user-centered design, possesses deep full-stack technical expertise, and is highly passionate about proactive problem-solving within dynamic development teams.

### Q: What is Aymen's professional objective?
**A:** Aymen aims to contribute to dynamic development teams as an innovative software developer. He focuses on delivering high-quality, scalable solutions and user-centered designs while leveraging his curious, hard-working, and team-player mindset.

### Q: What is Aymen looking for in his next job?
**A:** Aymen is looking for a role where he can be deeply invested in both the product and its users, rather than just receiving requirements and building features in isolation. He thrives in environments where engineers maintain ownership, influence product decisions, and contribute to the "why" behind features. He excites at the prospect of collaborating with product managers, designers, and engineers to understand customer problems firsthand and deliver true value.

---

## Section 2: Technical Skills Matrix

### Q: What programming languages does Aymen use?
**A:** Aymen is highly proficient in JavaScript and TypeScript.

### Q: What frontend frameworks and tools is Aymen experienced with?
**A:** His frontend toolkit includes:
* **Frameworks:** React, Next.js, VueJs, Nuxt, and React Native.
* **UI & Component Management:** Storybook and React Admin.
* **Testing & Tools:** MJML (for email templating).

### Q: What backend technologies and frameworks does Aymen specialize in?
**A:** His backend expertise includes:
* **Runtimes & Frameworks:** NodeJS, NestJS, Bun, and Hono.
* **API Technologies:** GraphQL, REST (including auto-generating OpenAPI clients), and Protocol Buffers (Protobuf).

### Q: What databases and ORMs does Aymen use?
**A:**
* **Databases:** PostgreSQL, DynamoDB, AWS Aurora DSQL, Redis.io, Firebase, and general SQL/NoSQL architectures.
* **ORMs:** TypeORM and DrizzleORM.

### Q: What DevOps, Cloud, and Infrastructure tools does Aymen have experience with?
**A:** His cloud and infrastructure skills comprise:
* **AWS Services:** AWS S3, AWS Lambda, AWS SQS, Amazon EventBridge, Amazon SNS, Amazon Cognito, and AWS IAM.
* **Containers & Messaging:** Docker and RabbitMQ.
* **CI/CD & Version Control:** GitHub Actions, Bitbucket CI/CD, Git, GitHub, and GitLab.

### Q: What tools does Aymen use for project management, analytics, and experiments?
**A:**
* **Product Analytics & Experimentation:** PostHog (for A/B tests) and Google Analytics (GA4) linked via Segment.
* **Collaboration & Management:** Jira and Confluence.
* **Third-Party Integrations:** SendGrid (email templates) and Docxtemplater/ILovePDF (document generation).

---

## Section 3: Professional Experience

### Q: What did Aymen do at MOIA?
**A:** Aymen worked as a Software Engineer at MOIA in Germany (Hybrid) from July 2026 to January 2027. His responsibilities and accomplishments included:
* Built an end-to-end work order automation pipeline, from event processing to automatic creation and UI management.
* Helped double team PR throughput from his second month.
* Refactored GraphQL APIs and optimized asynchronous processing.
* Wrote scripts to simplify deployments and config rollouts.
* Led a privacy-driven migration to eliminate stored employee personal data and migrated Cube.js analytics to the company Data Analytics Platform (DAP).
* Contributed to the company design system, shared event pipelines, protobuf contracts, access control, and production incident resolution.
* Took part in refinement and moderated dailies and retros.

### Q: What did Aymen do at InformMe GMBH?
**A:** Aymen worked as a Software Engineer (Consultant via ABZ Devloop) on-site in Germany for InformMe GMBH from January 2025 to December 2025. His responsibilities included:
* Participating heavily in the migration phase from a single-tenant to a multi-tenant architecture.
* Working across all aspects of the project, including architectural design processes and writing user stories.
* Introducing engineering best practices to the team, such as pre-commits and structured Pull Request (PR) reviews.
* Practicing pair programming with colleagues to accelerate delivery and ensure high-quality, production-ready tasks.

### Q: What were Aymen's responsibilities at Pflegia?
**A:** Aymen worked as a Software Engineer (Consultant via ABZ Devloop) remotely for Pflegia (Germany) between December 2023 and May 2024. During this time, he:
* Developed across all parts of the project ecosystem, including the administrative dashboard, candidate interface, and backend.
* Integrated the website tracking system by linking it to Segment and Google Analytics 4 (GA4).
* Designed and prepared dynamic email templates utilizing SendGrid.
* Built automated CV generation workflows using docxtemplater.
* Set up and executed functional A/B testing experiments using PostHog.
* Maintained and expanded UI components inside Storybook.

### Q: What did Aymen accomplish at Regiondo/Infinity?
**A:** Working remotely as a Fullstack Developer for Regiondo/Infinity from May 2022 to November 2023, Aymen:
* Built a brand-new Point of Sale (POS) system for booking functionalities completely from scratch.
* Successfully exposed this POS system as an embeddable web component.
* Architected and developed a Backend For Frontend (BFF) layer utilizing Hexagonal Architecture to seamlessly connect internal services.
* Collaborated directly with the DevOps team to ensure smooth deployment pipelines.
* Utilized and integrated internal packages, including authentication modules and auto-generated OpenAPI clients.
* Documented every phase of development and architecture within the company's Confluence workspace.

### Q: What was Aymen's role at BWM/Wssel?
**A:** Aymen worked remotely as a Fullstack Developer for BWM/Wssel in KSA from August 2019 to November 2021. His key outputs included:
* Developing a cross-platform mobile application specifically designed to help users learn new languages.
* Contributing actively to sprint planning sessions.
* Triaging bugs and engineering new features for three distinct mobile applications: Customer, Store, and Driver apps.
* Playing a central role in migrating the legacy administrative dashboard website over to React.
* Taking ownership of engineering tasks for the driver app.

---

## Section 4: Deep Dives, Key Achievements & Case Studies

### Q: What challenging projects can Aymen talk about?
**A:** Aymen can share more than one challenging project story, depending on what is most relevant. Two strong examples are:
* **InformMe (image-processing scalability):** A cloud-native optimization where he moved signature image uploads and processing off the backend using AWS S3 pre-signed URLs and AWS Lambda.
* **MOIA (work order automation pipeline):** An end-to-end automation pipeline that created work orders automatically from report lifecycle events, including event processing and UI management.

### Q: Can you describe a highly challenging project Aymen worked on at InformMe?
**A:** At InformMe, Aymen proactively optimized an image-processing feature that originally required customers to upload signature images directly to the backend server. Identifying that image processing is CPU-intensive and posed a strict threat to system scalability as usage grew, he engineered a cloud-native, decoupled architecture.

He designed the solution using Amazon S3 pre-signed URLs to enable direct client-side uploads, eliminating server-side file transfer overhead. He then leveraged AWS Lambda to offload image processing and resizing entirely from the core application backend. To optimize user experience on the frontend dashboard, he implemented a short-polling mechanism that rendered a loading indicator and instantly displayed the signature as soon as the Lambda function finished processing.

Despite a tight timeline of just two days before a critical client review, and having no previous experience with AWS Lambda, Aymen rapidly deployed a production-ready proof of concept to staging. The client demo succeeded perfectly, resulting in a significantly smoother upload experience and eliminating an active infrastructure bottleneck before it hit production scale.

### Q: Can you describe a highly challenging project Aymen worked on at MOIA?
**A:** At MOIA, Aymen was tasked with building an end-to-end work order automation pipeline where work orders would be automatically created based on reports being created or closed, including the event processing and UI management.

The biggest challenge was taking ownership of the entire flow while working with parts of the system he hadn't worked with before, especially during his first months at the company. He approached it by first understanding the existing architecture and business requirements, then breaking the problem down into smaller pieces and evaluating different approaches before implementing them. He also made sure to challenge his own assumptions, get feedback from teammates, and validate decisions rather than simply choosing the quickest solution.

The result was a complete automation workflow that reduced manual work and connected several parts of the system. For Aymen, the most valuable part was being able to take an idea with several unknowns and turn it into a production-ready feature while learning a new domain and codebase.

### Q: What is Aymen's most significant high-scale professional achievement?
**A:** During his career, Aymen contributed to building and maintaining a massively scaled platform that successfully grew to serve over 500,000 customers. The application managed complex operations supporting more than 1,000 franchise partners, maximizing service availability for merchants across multiple regions. Furthermore, the system successfully powered a massive delivery ecosystem comprised of over 6,000 active drivers, ensuring highly efficient and reliable order fulfillment at scale. This experience provided him with extensive expertise in handling high-volume transactions and massive user bases.

---

## Section 5: Education, Languages, and Personal Interests

### Q: What is Aymen's educational background?
**A:**
* **Degree:** Software Engineer, FST University (Graduated 2019).
* **Preparatory Studies:** Pre-Engineering School, FST University (2015–2016).

### Q: What languages does Aymen speak?
**A:** Aymen is trilingual and speaks Arabic, English, and French.

### Q: What does Aymen like to do in his free time? / What are his interests?
**A:** Outside of core software engineering, Aymen is highly active:
* **Sports:** He loves playing football and ping pong.
* **Activities:** He enjoys reading books and is an active technical blogger (you can read his insights on his personal Blog).

## Section 6: Summary of Experience & Tenure

### Q: How many total years of experience does Aymen have?
**A:** Aymen has over 6 years of professional software engineering experience. His career spans from August 2019 to January 2027, covering full-time, freelance, and senior-level roles across full-stack web and mobile development.

### Q: How is Aymen's years of experience broken down by role?
**A:** His career progression includes the following tenures:
* **Software Engineer** at MOIA: 7 months (Jul 2026 – Jan 2027).
* **Software Engineer (Consultant via ABZ Devloop)** at InformMe GMBH: 1 year (Jan 2025 – Dec 2025).
* **Software Engineer (Consultant via ABZ Devloop)** at Pflegia: 6 months (Dec 2023 – May 2024).
* **Fullstack Developer** at Regiondo/Infinity: 1 year 6 months (May 2022 – Nov 2023).
* **Fullstack Developer** at BWM/Wssel: 2 years 4 months (Aug 2019 – Nov 2021).
