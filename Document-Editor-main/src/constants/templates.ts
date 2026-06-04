 export const templates = [
{
    id: "blank", 
    label: "Blank Document", 
    imageUrl: "/blank-document.svg",
    initialContent:"",
},
{
    id: "software-proposal", 
    label: "Software Development proposal", 
    imageUrl: "/software-proposal.svg",
    initialContent:`<h1 style="text-align: center;">Software Development Proposal</h1>
  <p style="text-align: center;">By [Your Company Name]</p>

  <h2>1. Summary</h2>
  <p>We propose a custom software solution to streamline [Client]'s operations and improve scalability.</p>

  <h2>2. Scope</h2>
  <ul>
    <li>Requirement analysis</li>
    <li>Design & Development</li>
    <li>Integration & Testing</li>
    <li>Deployment & Support</li>
  </ul>

  <h2>3. Timeline</h2>
  <p>12 weeks total: 2 (Planning) + 8 (Development) + 2 (Launch)</p>

  <h2>4. Budget</h2>
  <p>Estimated: $XX,XXX (includes development, testing, and support)</p>

  <h2>5. Approval</h2>
  <p>Signature: ____________________ &nbsp;&nbsp; Date: __________</p>`,
},
{
    id: "project-proposal", 
    label: "Project proposal", 
    imageUrl: "/project-proposal.svg",
    initialContent:`<h1 style="text-align: center; color: #2c3e50;">Project Proposal</h1>
  
  <p><strong>Project Title:</strong> <span style="color: #2980b9;">[Your Project Title Here]</span></p>
  <p><strong>Prepared By:</strong> <span style="color: #2980b9;">[Your Name or Organization]</span></p>
  <p><strong>Date:</strong> <span style="color: #2980b9;">[Proposal Date]</span></p>

  <hr style="margin: 20px 0;">

  <h2 style="color: #2c3e50;">1. Introduction</h2>
  <p>
    This proposal outlines the plan for the <strong>[Project Title]</strong>. The purpose of this project is to
    address [problem/need] by delivering a tailored solution that is efficient, scalable, and user-centric.
  </p>

  <h2 style="color: #2c3e50;">2. Objectives</h2>
  <ul style="margin-left: 20px;">
    <li>Clearly define the project goals and expected outcomes</li>
    <li>Establish milestones and timelines</li>
    <li>Outline technical and business requirements</li>
  </ul>

  <h2 style="color: #2c3e50;">3. Proposed Solution</h2>
  <p>
    The proposed solution involves developing a [web/mobile/desktop] application that allows users to [key features/functions].
    The system will be built using [tech stack] and adhere to modern design and security practices.
  </p>

  <h2 style="color: #2c3e50;">4. Timeline & Deliverables</h2>
  <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
    <thead>
      <tr style="background-color: #ecf0f1;">
        <th style="border: 1px solid #ccc; padding: 8px;">Phase</th>
        <th style="border: 1px solid #ccc; padding: 8px;">Duration</th>
        <th style="border: 1px solid #ccc; padding: 8px;">Deliverables</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="border: 1px solid #ccc; padding: 8px;">Planning</td>
        <td style="border: 1px solid #ccc; padding: 8px;">1 Week</td>
        <td style="border: 1px solid #ccc; padding: 8px;">Requirements Doc, Timeline</td>
      </tr>
      <tr>
        <td style="border: 1px solid #ccc; padding: 8px;">Design</td>
        <td style="border: 1px solid #ccc; padding: 8px;">2 Weeks</td>
        <td style="border: 1px solid #ccc; padding: 8px;">Wireframes, UI Mockups</td>
      </tr>
      <tr>
        <td style="border: 1px solid #ccc; padding: 8px;">Development</td>
        <td style="border: 1px solid #ccc; padding: 8px;">4 Weeks</td>
        <td style="border: 1px solid #ccc; padding: 8px;">Functional App</td>
      </tr>
      <tr>
        <td style="border: 1px solid #ccc; padding: 8px;">Testing & Launch</td>
        <td style="border: 1px solid #ccc; padding: 8px;">1 Week</td>
        <td style="border: 1px solid #ccc; padding: 8px;">Final QA, Live Deployment</td>
      </tr>
    </tbody>
  </table>

  <h2 style="color: #2c3e50;">5. Budget Estimate</h2>
  <p>
    The total estimated budget for this project is <strong>$XX,XXX</strong>. This includes development, testing, design, deployment, and support.
  </p>

  <h2 style="color: #2c3e50;">6. Conclusion</h2>
  <p>
    We believe this project will provide tangible value by [key benefits]. We look forward to collaborating with you and bringing this vision to life.
  </p>

  <p style="margin-top: 30px;">Sincerely,</p>
  <p>
    <strong>[Your Name]</strong><br>
    <strong>[Position / Team]</strong><br>
    <strong>[Organization]</strong>
  </p>`,
},
{
    id: "business-letter", 
    label: "Business Letter", 
    imageUrl: "/business-letter.svg",
    initialContent:`<p style="margin: 0 0 20px 0;">[Your Name]<br />
  [Your Address Line 1]<br />
  [Your Address Line 2]</p>

  <p style="margin: 0 0 20px 0;">[Date: April 11, 2025]</p>

  <p style="margin: 0 0 20px 0;">[Recipient's Name]<br />
  [Recipient's Position]<br />
  [Company Name]<br />
  [Company Address Line 1]<br />
  [Company Address Line 2]</p>

  <p style="margin: 0 0 20px 0;">Dear [Recipient's Name],</p>

  <p style="margin: 0 0 20px 0;">
    I am writing to formally communicate [your purpose here — e.g., your interest in a collaboration, concern, inquiry, etc.]. 
    This letter serves as a formal introduction and a means to express my professional intent.
  </p>

  <p style="margin: 0 0 20px 0;">
    [Include any necessary background, key points, or requests. Keep your paragraphs short and to the point.]
  </p>

  <p style="margin: 0 0 20px 0;">
    Thank you for taking the time to read this letter. I look forward to your response and hope we can connect soon to discuss this matter further.
  </p>

  <p style="margin: 0 0 20px 0;">Sincerely,<br /><br />
  [Your Name]</p>`,
},
{
    id: "resume", 
    label: "Resume", 
    imageUrl: "/resume.svg",
    initialContent:`<h1 style="font-size: 28px; margin-bottom: 5px;">John Doe</h1>
  <p style="margin: 0 0 10px 0;">Email: john.doe@example.com | Phone: (123) 456-7890 | LinkedIn: linkedin.com/in/johndoe</p>

  <hr style="border: 1px solid #ccc;" />

  <h2 style="font-size: 18px; margin-top: 20px;">Professional Summary</h2>
  <p style="margin: 0 0 10px 0;">
    Detail-oriented software engineer with 5+ years of experience in full-stack web development, specializing in JavaScript, React, and Node.js.
    Passionate about building user-focused applications and improving team workflows through automation and innovation.
  </p>

  <h2 style="font-size: 18px; margin-top: 20px;">Skills</h2>
  <ul style="margin: 0 0 10px 20px;">
    <li>JavaScript, TypeScript, Python</li>
    <li>React, Next.js, Node.js, Express</li>
    <li>MongoDB, PostgreSQL, Firebase</li>
    <li>REST APIs, GraphQL</li>
    <li>Git, Docker, CI/CD pipelines</li>
  </ul>

  <h2 style="font-size: 18px; margin-top: 20px;">Experience</h2>
  <p style="margin: 0;"><strong>Senior Software Engineer</strong> — Tech Solutions Inc.</p>
  <p style="margin: 0 0 5px 0;"><em>Jan 2021 – Present | New York, NY</em></p>
  <ul style="margin: 0 0 10px 20px;">
    <li>Led development of a scalable customer dashboard using React and GraphQL.</li>
    <li>Reduced page load time by 40% through performance optimizations.</li>
    <li>Mentored 3 junior developers and conducted regular code reviews.</li>
  </ul>

  <p style="margin: 0;"><strong>Full Stack Developer</strong> — CodeCraft Labs</p>
  <p style="margin: 0 0 5px 0;"><em>Jun 2018 – Dec 2020 | Remote</em></p>
  <ul style="margin: 0 0 10px 20px;">
    <li>Built end-to-end features in a SaaS CRM platform with Node.js and Vue.</li>
    <li>Integrated Stripe for billing and subscription management.</li>
    <li>Wrote unit and integration tests using Jest and Cypress.</li>
  </ul>

  <h2 style="font-size: 18px; margin-top: 20px;">Education</h2>
  <p style="margin: 0;"><strong>Bachelor of Science in Computer Science</strong></p>
  <p style="margin: 0 0 10px 0;"><em>University of California, Berkeley | Graduated 2018</em></p>

  <h2 style="font-size: 18px; margin-top: 20px;">Certifications</h2>
  <ul style="margin: 0 0 10px 20px;">
    <li>AWS Certified Solutions Architect – Associate</li>
    <li>Scrum Master Certified (SMC)</li>
  </ul>`,
},
{
    id: "cover-letter", 
    label: "Cover Letter", 
    imageUrl: "/cover-letter.svg",
    initialContent:`<p style="margin: 0 0 20px 0;">
    John Doe<br />
    123 Main Street<br />
    New York, NY 10001<br />
    john.doe@example.com | (123) 456-7890
  </p>

  <p style="margin: 0 0 20px 0;">
    April 11, 2025
  </p>

  <p style="margin: 0 0 20px 0;">
    Jane Smith<br />
    Hiring Manager<br />
    Creative Tech Co.<br />
    456 Innovation Drive<br />
    San Francisco, CA 94107
  </p>

  <p style="margin: 0 0 20px 0;">Dear Ms. Smith,</p>

  <p style="margin: 0 0 20px 0;">
    I am writing to express my interest in the Front-End Developer position at Creative Tech Co., as advertised. 
    With over five years of experience building responsive web applications and a strong foundation in modern JavaScript frameworks, 
    I am confident in my ability to contribute to your team’s innovative projects.
  </p>

  <p style="margin: 0 0 20px 0;">
    At Tech Solutions Inc., I led the development of a customer-facing dashboard using React and Next.js, 
    which improved user engagement by 35%. I’m passionate about clean design, intuitive user interfaces, and maintainable code.
    What excites me about Creative Tech Co. is your commitment to cutting-edge design and user-first experiences.
  </p>

  <p style="margin: 0 0 20px 0;">
    I would welcome the opportunity to bring my technical skills and creative energy to your team. 
    Thank you for considering my application. I look forward to the possibility of discussing this role further.
  </p>

  <p style="margin: 0 0 20px 0;">Sincerely,<br /><br />John Doe</p>`,
},
{
    id: "letter", 
    label: "Letter", 
    imageUrl: "/letter.svg",
    initialContent:` <p style="margin: 0 0 20px 0;">
    John Doe<br />
    123 Maple Street<br />
    Hometown, USA 12345
  </p>

  <p style="margin: 0 0 20px 0;">
    April 11, 2025
  </p>

  <p style="margin: 0 0 20px 0;">
    Jane Smith<br />
    456 Oak Avenue<br />
    Cityville, USA 67890
  </p>

  <p style="margin: 0 0 20px 0;">
    Dear Jane,
  </p>

  <p style="margin: 0 0 20px 0;">
    I hope this letter finds you well. I’m writing to thank you for your help during my recent visit. 
    Your support and hospitality were greatly appreciated.
  </p>

  <p style="margin: 0 0 20px 0;">
    Please let me know if there’s anything I can do in return. Looking forward to staying in touch.
  </p>

  <p style="margin: 0 0 20px 0;">
    Sincerely,<br /><br />
    John
  </p>`,
},
{
    id: "brochure", 
    label: "Brochure", 
    imageUrl: "/brochure.png",
    initialContent:`<h2 style="font-size: 18px; margin-bottom: 10px;">Welcome</h2>
    <p style="font-size: 14px; line-height: 1.6;">
      Thank you for your interest in <strong>Bright Solutions</strong>. 
      We are a creative agency focused on helping brands shine with innovative digital strategies.
    </p>
    <h3 style="font-size: 16px; margin-top: 20px;">Our Mission</h3>
    <p style="font-size: 14px;">
      Deliver powerful ideas with elegant design and measurable impact.
    </p>
  </div>

  <!-- Center Panel -->
  <div style="flex: 1; padding: 20px; background-color: #fff;">
    <h2 style="font-size: 18px; margin-bottom: 10px;">What We Do</h2>
    <ul style="font-size: 14px; padding-left: 20px; line-height: 1.6;">
      <li>Website Design & Development</li>
      <li>Social Media Marketing</li>
      <li>SEO & Content Strategy</li>
      <li>Brand Identity & Graphic Design</li>
    </ul>
    <h3 style="font-size: 16px; margin-top: 20px;">Why Choose Us?</h3>
    <p style="font-size: 14px;">
      We combine creativity, data, and technology to help your brand grow faster and smarter.
    </p>
  </div>

  <!-- Right Panel -->
  <div style="flex: 1; padding: 20px; background-color: #f0f0f0;">
    <h2 style="font-size: 18px; margin-bottom: 10px;">Contact Us</h2>
    <p style="font-size: 14px;">
      <strong>Bright Solutions</strong><br />
      123 Innovation Drive<br />
      Los Angeles, CA 90001<br />
      Phone: (123) 456-7890<br />
      Email: hello@brightsolutions.com
    </p>
    <h3 style="font-size: 16px; margin-top: 20px;">Follow Us</h3>
    <p style="font-size: 14px;">
      Instagram | Twitter | LinkedIn
    </p>`,
},
{
    id: "recipe", 
    label: "Recipe", 
    imageUrl: "/recipe.png",
    initialContent:`<h1 style="text-align: center; color: #b84d00;">Chicken Biryani</h1>
  
  <p style="text-align: center; font-size: 14px; color: #666;">
    A flavorful and aromatic rice dish layered with spiced chicken, herbs, and fried onions.
  </p>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px;">📝 Ingredients</h2>
  <ul style="padding-left: 20px;">
    <li>2 cups Basmati rice</li>
    <li>500g chicken (cut into pieces)</li>
    <li>1 cup yogurt</li>
    <li>2 onions, thinly sliced</li>
    <li>2 tomatoes, chopped</li>
    <li>2 tbsp ginger garlic paste</li>
    <li>Whole spices (bay leaf, cinnamon, cardamom, cloves)</li>
    <li>1 tsp turmeric powder</li>
    <li>1 tsp red chili powder</li>
    <li>1/2 tsp garam masala</li>
    <li>Fresh coriander & mint leaves</li>
    <li>Saffron soaked in warm milk (optional)</li>
    <li>Salt to taste</li>
    <li>Oil or ghee</li>
  </ul>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px;">👩‍🍳 Instructions</h2>
  <ol style="padding-left: 20px;">
    <li>Wash and soak basmati rice for 30 minutes.</li>
    <li>Marinate chicken with yogurt, turmeric, chili powder, salt, and ginger-garlic paste. Set aside for 1 hour.</li>
    <li>Heat oil in a pan, fry onions until golden brown. Remove half for garnishing.</li>
    <li>Add whole spices, chopped tomatoes, and marinated chicken. Cook until chicken is tender.</li>
    <li>Boil rice with salt until 70% cooked. Drain and set aside.</li>
    <li>Layer rice and chicken in a pot: start with rice, then chicken, fried onions, mint, and coriander. Repeat.</li>
    <li>Pour saffron milk on top (if using). Cover tightly and cook on low heat (dum) for 15-20 minutes.</li>
    <li>Let it rest, then fluff gently and serve hot with raita or salad.</li>
  </ol>

  <p style="text-align: center; margin-top: 20px;">
    🌟 <em>Enjoy your delicious homemade biryani!</em>
  </p>`,
},
{
    id: "meeting-notes", 
    label: "Meeting Notes", 
    imageUrl: "/meeting-notes.png",
    initialContent:`<h1 style="text-align: center; color: #005b96; margin-bottom: 10px;">Meeting Notes</h1>

  <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
    <tr>
      <td style="padding: 8px;"><strong>Date:</strong></td>
      <td style="padding: 8px;">April 11, 2025</td>
    </tr>
    <tr style="background-color: #f9f9f9;">
      <td style="padding: 8px;"><strong>Time:</strong></td>
      <td style="padding: 8px;">10:00 AM – 11:00 AM</td>
    </tr>
    <tr>
      <td style="padding: 8px;"><strong>Location:</strong></td>
      <td style="padding: 8px;">Zoom / Conference Room A</td>
    </tr>
    <tr style="background-color: #f9f9f9;">
      <td style="padding: 8px;"><strong>Attendees:</strong></td>
      <td style="padding: 8px;">Alice, Bob, Charlie, Dana</td>
    </tr>
  </table>

  <h2 style="color: #333; border-bottom: 1px solid #ccc; padding-bottom: 4px;">Agenda</h2>
  <ul style="padding-left: 20px; margin-top: 8px;">
    <li>Project timeline updates</li>
    <li>Budget adjustments</li>
    <li>New marketing strategies</li>
    <li>Q&A and next steps</li>
  </ul>

  <h2 style="color: #333; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-top: 24px;">Discussion Notes</h2>
  <p><strong>Project Updates:</strong> Timeline remains on track; design phase 90% complete.</p>
  <p><strong>Budget:</strong> Approved extra allocation for marketing campaign.</p>
  <p><strong>Marketing:</strong> Exploring targeted ads + influencer outreach.</p>

  <h2 style="color: #333; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-top: 24px;">Action Items</h2>
  <ul style="padding-left: 20px;">
    <li>✅ Bob to finalize design assets by April 14</li>
    <li>✅ Dana to draft influencer brief</li>
    <li>❌ Charlie to confirm ad spend by next meeting</li>
  </ul>

  <h2 style="color: #333; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-top: 24px;">Next Meeting</h2>
  <p>📅 <strong>Date:</strong> April 18, 2025</p>
  <p>📍 <strong>Location:</strong> Online – Zoom</p>`,
},
{
    id: "training-proposal", 
    label: "Training Proposal", 
    imageUrl: "/training-proposal.png",
    initialContent:`<h1 style="text-align: center; color: #0077cc;">Training Proposal</h1>
  
  <h2 style="color: #333; margin-top: 20px; border-bottom: 2px solid #eee; padding-bottom: 5px;">📝 Objective</h2>
  <p style="font-size: 14px; margin-bottom: 20px;">
    The purpose of this proposal is to outline a training program designed to enhance employees' skills in
    project management and leadership. This training will be conducted over a series of workshops.
  </p>
  
  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px;">📅 Training Schedule</h2>
  <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
    <tr style="background-color: #f9f9f9;">
      <td style="padding: 8px;"><strong>Session 1:</strong></td>
      <td style="padding: 8px;">Introduction to Project Management</td>
      <td style="padding: 8px;">April 20, 2025 - 10:00 AM</td>
    </tr>
    <tr>
      <td style="padding: 8px;"><strong>Session 2:</strong></td>
      <td style="padding: 8px;">Leadership Skills Development</td>
      <td style="padding: 8px;">April 22, 2025 - 2:00 PM</td>
    </tr>
    <tr style="background-color: #f9f9f9;">
      <td style="padding: 8px;"><strong>Session 3:</strong></td>
      <td style="padding: 8px;">Conflict Resolution and Team Dynamics</td>
      <td style="padding: 8px;">April 24, 2025 - 10:00 AM</td>
    </tr>
  </table>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px;">🎯 Target Audience</h2>
  <p style="font-size: 14px;">
    This training is aimed at employees in mid-level management and aspiring leaders who wish to improve their
    project management and leadership abilities.
  </p>
  
  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px;">📚 Training Methodology</h2>
  <ul style="padding-left: 20px;">
    <li>Interactive workshops</li>
    <li>Case studies and real-life examples</li>
    <li>Group activities and discussions</li>
    <li>Q&A sessions for clarity</li>
  </ul>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px;">💡 Expected Outcomes</h2>
  <ul style="padding-left: 20px;">
    <li>Improved project planning and execution skills</li>
    <li>Enhanced leadership and team management abilities</li>
    <li>Ability to handle conflicts effectively</li>
    <li>Increased employee engagement and productivity</li>
  </ul>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px;">💼 Budget</h2>
  <table style="width: 100%; border-collapse: collapse;">
    <tr>
      <td style="padding: 8px;"><strong>Trainer Fees:</strong></td>
      <td style="padding: 8px;">$5,000</td>
    </tr>
    <tr style="background-color: #f9f9f9;">
      <td style="padding: 8px;"><strong>Materials & Supplies:</strong></td>
      <td style="padding: 8px;">$1,000</td>
    </tr>
    <tr>
      <td style="padding: 8px;"><strong>Total Cost:</strong></td>
      <td style="padding: 8px; font-weight: bold;">$6,000</td>
    </tr>
  </table>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 24px;">📞 Contact</h2>
  <p style="font-size: 14px;">
    For more information, please contact: <strong>John Doe</strong> at <a href="mailto:john.doe@example.com" style="color: #0077cc;">john.doe@example.com</a>
  </p>
  
  <p style="text-align: center; margin-top: 20px;">
    <em>We look forward to your participation in this training program!</em>
  </p>`,
},
{
    id: "job-offer-letter", 
    label: "Job Offer Letter", 
    imageUrl: "/job-offer-letter.png",
    initialContent:`<h1 style="text-align: center; color: #0077cc;">Job Offer Letter</h1>
  
  <p style="font-size: 14px;">
    <strong>Company Name:</strong> XYZ Corporation <br>
    <strong>Address:</strong> 123 Business Street, Suite 456, City, State, 12345 <br>
    <strong>Phone:</strong> (123) 456-7890 <br>
    <strong>Email:</strong> hr@xyzcorporation.com
  </p>
  
  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 24px;">Dear [Candidate Name],</h2>
  
  <p style="font-size: 14px;">
    We are pleased to offer you the position of <strong>[Job Title]</strong> with XYZ Corporation. After reviewing your qualifications, we are confident that your skills and experience will be an excellent fit for our team.
  </p>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 24px;">Job Details</h2>
  
  <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
    <tr style="background-color: #f9f9f9;">
      <td style="padding: 8px;"><strong>Start Date:</strong></td>
      <td style="padding: 8px;">[Start Date]</td>
    </tr>
    <tr>
      <td style="padding: 8px;"><strong>Salary:</strong></td>
      <td style="padding: 8px;">$[Salary Amount] per year</td>
    </tr>
    <tr style="background-color: #f9f9f9;">
      <td style="padding: 8px;"><strong>Job Location:</strong></td>
      <td style="padding: 8px;">[Office Location]</td>
    </tr>
    <tr>
      <td style="padding: 8px;"><strong>Job Hours:</strong></td>
      <td style="padding: 8px;">[Working Hours]</td>
    </tr>
  </table>

  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 24px;">Employee Benefits</h2>
  <ul style="padding-left: 20px;">
    <li>Health, Dental, and Vision insurance</li>
    <li>401(k) retirement plan with company matching</li>
    <li>Paid time off (PTO) and holidays</li>
    <li>Employee stock option program</li>
    <li>Professional development opportunities</li>
  </ul>
  
  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 24px;">Conditions of Employment</h2>
  <p style="font-size: 14px;">
    Please note that this offer is contingent upon the successful completion of a background check and drug screening. You will also need to sign an employee agreement and non-disclosure agreement (NDA) prior to your start date.
  </p>
  
  <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 24px;">Next Steps</h2>
  <p style="font-size: 14px;">
    If you accept this offer, please sign the attached offer letter and return it to us by [Offer Expiry Date]. Should you have any questions or need further clarification, please do not hesitate to contact us.
  </p>
  
  <p style="font-size: 14px; margin-top: 20px;">
    We look forward to having you join our team at XYZ Corporation. We believe you will be a valuable addition and make a significant contribution to our success.
  </p>

  <p style="font-size: 14px;">
    Sincerely, <br>
    <strong>[Your Name]</strong> <br>
    Human Resources Manager <br>
    XYZ Corporation <br>
    Email: hr@xyzcorporation.com <br>
    Phone: (123) 456-7890
  </p>
  
  <p style="font-size: 14px;">
    <strong>Acceptance:</strong><br>
    I, [Candidate Name], hereby accept the job offer for the position of [Job Title] with XYZ Corporation. I understand the terms and conditions outlined in this offer letter and agree to abide by them.
  </p>
  
  <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
    <tr>
      <td style="padding: 8px;"><strong>Candidate Signature:</strong></td>
      <td style="padding: 8px;">___________________________</td>
    </tr>
    <tr>
      <td style="padding: 8px;"><strong>Date:</strong></td>
      <td style="padding: 8px;">___________________________</td>
    </tr>
  </table>`,
},
{
    id: "essay", 
    label: "Essay", 
    imageUrl: "/essay.png",
    initialContent:`<h1 style="text-align: center; color: #0077cc;">The Impact of Technology on Society</h1>
  
  <p style="font-size: 14px;">
    <strong>By:</strong> [Author Name] <br>
    <strong>Date:</strong> [Date of Submission]
  </p>

  <p style="font-size: 16px;">
    Technology has significantly shaped the modern world, altering the way we interact, work, and live. The impact of technology on society is vast and multifaceted, encompassing both positive and negative outcomes. In this essay, we will explore how technology has influenced society, focusing on its effects on communication, education, and employment.
  </p>

  <h2 style="font-size: 18px; margin-top: 24px; color: #333;">Introduction</h2>
  <p style="font-size: 16px;">
    The advent of technology has revolutionized nearly every aspect of human existence. From the invention of the wheel to the rise of the internet, technological advancements have continually reshaped our lives. Today, we are more connected than ever before, but the rapid pace of technological development also presents challenges that society must navigate.
  </p>

  <h2 style="font-size: 18px; margin-top: 24px; color: #333;">The Positive Effects of Technology</h2>
  <p style="font-size: 16px;">
    One of the most notable positive effects of technology is the advancement of communication. The development of smartphones, social media platforms, and messaging apps has made it easier for people to stay connected across long distances. These tools have broken down barriers of time and geography, allowing for real-time interaction regardless of location.
  </p>
  <p style="font-size: 16px;">
    Additionally, technology has revolutionized the field of education. With the rise of online learning platforms and digital resources, students now have access to a wealth of information at their fingertips. This has made education more accessible, allowing people from different backgrounds and locations to pursue knowledge and skill development.
  </p>

  <h2 style="font-size: 18px; margin-top: 24px; color: #333;">The Negative Effects of Technology</h2>
  <p style="font-size: 16px;">
    While technology has brought many benefits, it has also led to certain negative effects. One significant concern is the rise of digital addiction. With the increasing reliance on smartphones and social media, many individuals find themselves spending excessive amounts of time online. This can lead to a range of issues, including a decline in mental health, diminished productivity, and reduced social interaction in the physical world.
  </p>
  <p style="font-size: 16px;">
    Another negative impact of technology is the potential for job displacement. As automation and artificial intelligence continue to evolve, many traditional jobs are being replaced by machines or algorithms. This raises concerns about the future of employment, particularly for workers in industries that are highly susceptible to automation.
  </p>

  <h2 style="font-size: 18px; margin-top: 24px; color: #333;">Conclusion</h2>
  <p style="font-size: 16px;">
    In conclusion, technology has had a profound impact on society, with both positive and negative consequences. It has connected us in ways that were once unimaginable, offering new opportunities for communication, education, and growth. However, it has also introduced challenges such as digital addiction and job displacement. As we continue to advance technologically, it is essential that we strike a balance between embracing the benefits of innovation and addressing its potential downsides. The future of society will depend on how we navigate the complex relationship between technology and humanity.
  </p>

  <p style="font-size: 14px; text-align: center; margin-top: 40px;">
    <strong>References:</strong> <br>
    [1] Author, A. (Year). *Title of the Book or Article*. Publisher/Journal. <br>
    [2] Author, B. (Year). *Title of the Book or Article*. Publisher/Journal.
  </p>`,
},
{
    id: "book", 
    label: "Book", 
    imageUrl: "/book.png",
    initialContent:`<h1 style="text-align: center; color: #0077cc;">The Journey of Knowledge</h1>
    <p style="font-size: 16px; text-align: center; font-style: italic;">An Exploration of Life's Greatest Lessons</p>
    
    <!-- Author Name -->
    <p style="font-size: 14px; text-align: center;">By: [Author Name]</p>

    <!-- Chapter 1 -->
    <div style="margin-top: 40px;">
        <h2 style="font-size: 24px; color: #333;">Chapter 1: The Beginning</h2>
        <p style="font-size: 16px;">
            The journey of knowledge begins with a single step. It is a path paved with curiosity, challenges, and triumphs. In this chapter, we will explore how our understanding of the world starts to unfold as we begin to ask questions and seek answers.
        </p>

        <p style="font-size: 16px;">
            Throughout history, the quest for knowledge has driven individuals to explore new ideas, discover new territories, and challenge the status quo. Whether in science, philosophy, or the arts, the search for knowledge has been a constant theme in human progress.
        </p>
    </div>

    <!-- Chapter 2 -->
    <div style="margin-top: 40px;">
        <h2 style="font-size: 24px; color: #333;">Chapter 2: The Road to Understanding</h2>
        <p style="font-size: 16px;">
            As we progress on our journey, we begin to encounter obstacles. These challenges are not necessarily roadblocks but rather stepping stones that push us to think critically and analyze the information we receive. This chapter will discuss the importance of perseverance in the pursuit of understanding.
        </p>

        <p style="font-size: 16px;">
            Learning to navigate the complexities of life requires an open mind and the ability to adapt. Sometimes, the most valuable lessons come from unexpected sources, and it is through these lessons that we develop a deeper understanding of the world around us.
        </p>
    </div>

    <!-- Chapter 3 -->
    <div style="margin-top: 40px;">
        <h2 style="font-size: 24px; color: #333;">Chapter 3: Applying Knowledge</h2>
        <p style="font-size: 16px;">
            Knowledge, no matter how vast, is useless unless it is applied. This chapter explores the practical side of learning and how we can use the knowledge we have acquired to make a positive impact in our lives and the world around us.
        </p>

        <p style="font-size: 16px;">
            From small personal decisions to large-scale societal changes, applying knowledge allows us to solve problems, innovate, and create meaningful change. By understanding the connections between theory and practice, we can better contribute to the world we live in.
        </p>
    </div>

    <!-- Chapter 4 -->
    <div style="margin-top: 40px;">
        <h2 style="font-size: 24px; color: #333;">Chapter 4: The Pursuit of Wisdom</h2>
        <p style="font-size: 16px;">
            The journey does not end with knowledge; it continues with wisdom. Wisdom is the ability to use knowledge in the best possible way. In this chapter, we will discuss how the pursuit of wisdom leads to a richer and more fulfilling life, and how wisdom can guide us in making choices that benefit not only ourselves but others as well.
        </p>

        <p style="font-size: 16px;">
            Wisdom is not just about knowing more—it is about understanding what is truly important and using that understanding to live a life that reflects our values and beliefs.
        </p>
    </div>

    <!-- Conclusion -->
    <div style="margin-top: 40px;">
        <h2 style="font-size: 24px; color: #333;">Conclusion</h2>
        <p style="font-size: 16px;">
            The journey of knowledge is never-ending. As we continue to seek, learn, and apply the lessons of life, we move ever closer to understanding the world and ourselves. This book serves as a reminder that the pursuit of knowledge is not just about accumulating facts but about using those facts to enrich our lives and the lives of others.
        </p>

        <p style="font-size: 16px;">
            Let us all continue this journey with an open heart, a curious mind, and a dedication to applying what we know for the greater good.
        </p>
    </div>

    <!-- Acknowledgments -->
    <div style="margin-top: 40px;">
        <h2 style="font-size: 24px; color: #333;">Acknowledgments</h2>
        <p style="font-size: 16px;">
            I would like to extend my deepest gratitude to all those who have contributed to my journey of learning and understanding. Without the support and guidance of family, friends, and mentors, this book would not have been possible.
        </p>`,
},
{
    id: "class-notes", 
    label: "Class Notes", 
    imageUrl: "/class-notes.png",
    initialContent:`<h1 style="text-align: center; color: #0077cc;">Class Notes</h1>

    <!-- Class Info -->
    <div style="margin-bottom: 20px;">
        <p style="font-size: 16px; font-weight: bold;">Date: <span style="font-weight: normal;">April 11, 2025</span></p>
        <p style="font-size: 16px; font-weight: bold;">Topic: <span style="font-weight: normal;">Introduction to HTML</span></p>
        <p style="font-size: 16px; font-weight: bold;">Instructor: <span style="font-weight: normal;">John Doe</span></p>
    </div>

    <!-- Lecture Notes -->
    <h2 style="font-size: 22px; color: #333;">Lecture Notes:</h2>
    <ul style="font-size: 16px; list-style-type: disc; padding-left: 20px;">
        <li>HTML stands for HyperText Markup Language.</li>
        <li>HTML is used to create the structure of web pages.</li>
        <li>The basic structure of an HTML document consists of the following elements:
            <ul style="font-size: 16px; list-style-type: circle; padding-left: 20px;">
                <li>&lt;html&gt; - The root element.</li>
                <li>&lt;head&gt; - Contains meta-information about the document.</li>
                <li>&lt;body&gt; - Contains the content of the page.</li>
            </ul>
        </li>
        <li>Common HTML tags include:
            <ul style="font-size: 16px; list-style-type: circle; padding-left: 20px;">
                <li>&lt;h1&gt;, &lt;h2&gt;...&lt;h6&gt; - Header tags.</li>
                <li>&lt;p&gt; - Paragraph tag.</li>
                <li>&lt;a&gt; - Anchor tag for links.</li>
                <li>&lt;ul&gt; - Unordered list tag.</li>
                <li>&lt;ol&gt; - Ordered list tag.</li>
                <li>&lt;li&gt; - List item tag.</li>
            </ul>
        </li>
    </ul>

    <!-- Example Code -->
    <h2 style="font-size: 22px; color: #333;">Example Code:</h2>
    <pre style="background-color: #f0f0f0; padding: 20px; border-radius: 4px;">
<code style="color: #333;">
&lt;!DOCTYPE html&gt;
&lt;html&gt;
    &lt;head&gt;
        &lt;title&gt;My First Web Page&lt;/title&gt;
    &lt;/head&gt;
    &lt;body&gt;
        &lt;h1&gt;Welcome to My Web Page&lt;/h1&gt;
        &lt;p&gt;This is a paragraph of text.&lt;/p&gt;
    &lt;/body&gt;
&lt;/html&gt;
</code>
    </pre>

    <!-- Key Takeaways -->
    <h2 style="font-size: 22px; color: #333;">Key Takeaways:</h2>
    <ul style="font-size: 16px; list-style-type: square; padding-left: 20px;">
        <li>HTML is the backbone of web page structure.</li>
        <li>It is important to properly structure HTML documents for accessibility and SEO.</li>
        <li>Tags like &lt;head&gt; and &lt;body&gt; are fundamental for every HTML document.</li>
    </ul>

    <!-- Next Class -->
    <div style="margin-top: 40px;">
        <h2 style="font-size: 22px; color: #333;">Next Class:</h2>
        <p style="font-size: 16px;">Topic: CSS Basics</p>
        <p style="font-size: 16px;">Date: April 12, 2025</p>`,
},
{
    id: "consulting-agreement", 
    label: "Consulting Agreement", 
    imageUrl: "/consulting-agreement.png",
    initialContent:`<h1 style="text-align: center; color: #0077cc;">Consulting Agreement</h1>

    <p style="font-size: 16px;">This Consulting Agreement ("Agreement") is made and entered into as of <strong>[Date]</strong>, by and between:</p>

    <h2 style="font-size: 20px; color: #333;">Consultant:</h2>
    <p style="font-size: 16px;">
        <strong>[Consultant Name]</strong>, having its principal place of business at <strong>[Consultant Address]</strong>, (the "Consultant").
    </p>

    <h2 style="font-size: 20px; color: #333;">Client:</h2>
    <p style="font-size: 16px;">
        <strong>[Client Name]</strong>, having its principal place of business at <strong>[Client Address]</strong>, (the "Client").
    </p>

    <h2 style="font-size: 20px; color: #333;">1. Scope of Work:</h2>
    <p style="font-size: 16px;">
        The Consultant agrees to provide consulting services to the Client as described below:
    </p>
    <ul style="font-size: 16px; list-style-type: disc; padding-left: 20px;">
        <li>Consultation on [service or topic]</li>
        <li>Advisory services regarding [specific tasks or responsibilities]</li>
        <li>Other services as mutually agreed upon in writing by both parties.</li>
    </ul>

    <h2 style="font-size: 20px; color: #333;">2. Compensation:</h2>
    <p style="font-size: 16px;">
        The Client agrees to pay the Consultant for the services rendered as follows:
    </p>
    <ul style="font-size: 16px; list-style-type: disc; padding-left: 20px;">
        <li>Hourly Rate: $[rate] per hour</li>
        <li>Payment will be made within [X] days after the completion of the services or submission of an invoice.</li>
        <li>Other fees: [Specify any additional fees if applicable]</li>
    </ul>

    <h2 style="font-size: 20px; color: #333;">3. Term:</h2>
    <p style="font-size: 16px;">
        The term of this Agreement will begin on <strong>[Start Date]</strong> and end on <strong>[End Date]</strong>, unless terminated earlier in accordance with the provisions of this Agreement.
    </p>

    <h2 style="font-size: 20px; color: #333;">4. Confidentiality:</h2>
    <p style="font-size: 16px;">
        Both parties agree to keep confidential any proprietary information, trade secrets, or other sensitive information that may be disclosed during the term of this Agreement.
    </p>

    <h2 style="font-size: 20px; color: #333;">5. Termination:</h2>
    <p style="font-size: 16px;">
        Either party may terminate this Agreement by providing <strong>[X] days</strong> written notice to the other party. In the event of termination, the Client will pay the Consultant for all services rendered up to the termination date.
    </p>

    <h2 style="font-size: 20px; color: #333;">6. Independent Contractor:</h2>
    <p style="font-size: 16px;">
        The Consultant is an independent contractor and is not an employee of the Client. The Consultant has no authority to enter into any agreements or obligations on behalf of the Client.
    </p>

    <h2 style="font-size: 20px; color: #333;">7. Governing Law:</h2>
    <p style="font-size: 16px;">
        This Agreement shall be governed by and construed in accordance with the laws of the state of <strong>[State]</strong>.
    </p>

    <h2 style="font-size: 20px; color: #333;">8. Dispute Resolution:</h2>
    <p style="font-size: 16px;">
        In the event of a dispute, the parties agree to attempt to resolve the matter through mediation before seeking other legal remedies.
    </p>

    <h2 style="font-size: 20px; color: #333;">9. Entire Agreement:</h2>
    <p style="font-size: 16px;">
        This Agreement represents the entire understanding between the parties and supersedes any previous discussions or agreements related to the subject matter herein.
    </p>

    <h2 style="font-size: 20px; color: #333;">IN WITNESS WHEREOF:</h2>
    <p style="font-size: 16px;">
        The parties have executed this Consulting Agreement as of the date first above written:
    </p>

    <p style="font-size: 16px; margin-top: 40px;">
        <strong>[Consultant Name]</strong><br/>
        Signature: _______________________ <br/>
        Date: ___________________________
    </p>

    <p style="font-size: 16px;">
        <strong>[Client Name]</strong><br/>
        Signature: _______________________ <br/>
        Date: ___________________________
    </p>`,
},


];