const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:\\Users\\sunka\\.gemini\\antigravity\\brain\\fd20121b-bc28-4505-b400-89323a18b4c1';

// Read images as base64
function imgToBase64(filename) {
  // Find the file by prefix
  const files = fs.readdirSync(ARTIFACT_DIR);
  const match = files.find(f => f.startsWith(filename));
  if (!match) { console.warn('Image not found:', filename); return ''; }
  const data = fs.readFileSync(path.join(ARTIFACT_DIR, match));
  return 'data:image/png;base64,' + data.toString('base64');
}

const homeImg      = imgToBase64('she_shield_home_');
const dashImg      = imgToBase64('she_shield_dashboard_');
const loginImg     = imgToBase64('she_shield_login_');
const registerImg  = imgToBase64('she_shield_register_');
const sosImg       = imgToBase64('she_shield_sos_active_');
const settingsImg  = imgToBase64('she_shield_settings_');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: 'Times New Roman', Times, serif; color: #111; background: #fff; }

  /* ── Cover Page ── */
  .cover {
    page-break-after: always;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    min-height: 100vh; padding: 40px;
    text-align: center;
  }
  .cover .college-name {
    font-size: 20px; font-weight: bold; text-transform: uppercase;
    color: #1a1a8c; letter-spacing: 1px;
  }
  .cover .college-affil {
    font-size: 13px; color: #333; margin: 6px 0 4px;
  }
  .cover .college-addr {
    font-size: 12px; color: #555;
  }
  .cover .divider {
    width: 80%; height: 2px; background: #1a1a8c;
    margin: 20px auto;
  }
  .cover .project-label {
    font-size: 14px; color: #555; margin-bottom: 8px;
  }
  .cover .project-title {
    font-size: 28px; font-weight: bold;
    color: #8b0057; margin: 10px 0 20px;
    text-transform: uppercase; letter-spacing: 2px;
  }
  .cover .submitted-by {
    font-size: 13px; color: #333; margin-top: 16px;
  }
  .cover .student-table {
    margin: 14px auto; border-collapse: collapse;
  }
  .cover .student-table td {
    padding: 5px 14px; font-size: 14px; text-align: left;
  }
  .cover .student-table td:first-child {
    font-weight: bold; color: #1a1a8c;
  }
  .cover .guide-section {
    font-size: 13px; margin-top: 30px; color: #333;
    line-height: 1.8;
  }
  .cover .academic-year {
    font-size: 14px; font-weight: bold;
    color: #1a1a8c; margin-top: 30px;
  }

  /* ── Generic Section ── */
  .section {
    page-break-before: always;
    padding: 50px 60px;
    min-height: 100vh;
  }
  .section-title {
    font-size: 20px; font-weight: bold;
    text-transform: uppercase; color: #1a1a8c;
    border-bottom: 2px solid #1a1a8c;
    padding-bottom: 8px; margin-bottom: 20px;
    text-align: center;
    letter-spacing: 1px;
  }
  h3 {
    font-size: 15px; font-weight: bold;
    color: #8b0057; margin: 18px 0 8px;
  }
  p {
    font-size: 13px; line-height: 1.8;
    color: #222; margin-bottom: 10px;
    text-align: justify;
  }
  ul, ol {
    font-size: 13px; line-height: 1.9;
    color: #222; margin: 8px 0 10px 22px;
  }
  li { margin-bottom: 4px; }

  /* ── Screenshots ── */
  .screenshot-container {
    margin: 20px auto;
    text-align: center;
    page-break-inside: avoid;
  }
  .screenshot-container img {
    width: 85%; border: 1px solid #ccc;
    border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  }
  .screenshot-caption {
    font-size: 12px; color: #555;
    margin-top: 6px; font-style: italic;
  }

  /* ── Tables ── */
  table.data-table {
    width: 100%; border-collapse: collapse;
    margin: 12px 0; font-size: 12.5px;
  }
  table.data-table th {
    background: #1a1a8c; color: #fff;
    padding: 8px 10px; text-align: left;
  }
  table.data-table td {
    border: 1px solid #ccc;
    padding: 7px 10px;
  }
  table.data-table tr:nth-child(even) td { background: #f5f5f5; }

  /* ── Certificate ── */
  .certificate-body {
    font-size: 14px; line-height: 2.2;
    text-align: justify; color: #222;
  }
  .certificate-signature {
    margin-top: 60px;
    display: flex; justify-content: space-between;
    font-size: 13px; font-weight: bold;
  }

  /* ── Page Number ── */
  @page { margin: 1.5cm 2cm; }

  /* ── Acknowledgement ── */
  .ack-body { font-size: 13.5px; line-height: 2; text-align: justify; color: #222; }
</style>
</head>
<body>

<!-- ══════════════════════════════════════════
     PAGE 1: COVER PAGE
══════════════════════════════════════════ -->
<div class="cover">
  <p class="college-name">Nagarjuna Government College (Autonomous)</p>
  <p class="college-affil">(Re-Accredited with 'A+' Grade by NAAC)</p>
  <p class="college-addr">Nalgonda - 508 001, Telangana, India</p>
  <div class="divider"></div>

  <p class="project-label">PROJECT REPORT</p>
  <p style="font-size:13px;color:#333;">Submitted in partial fulfillment of the requirements for the award of the Degree of</p>
  <p style="font-size:15px;font-weight:bold;color:#1a1a8c;margin:6px 0;">Bachelor of Science</p>
  <p style="font-size:13px;color:#333;">in</p>
  <p style="font-size:15px;font-weight:bold;color:#1a1a8c;margin:6px 0 18px;">Computer Science</p>

  <p class="project-title">She Shield</p>
  <p style="font-size:13px;color:#555;margin-bottom:20px;">An AI-Powered Women's Safety & Protection Web Application</p>

  <div class="divider"></div>

  <p class="submitted-by"><strong>Submitted by:</strong></p>
  <table class="student-table">
    <tr><td>Name</td><td>:</td><td><strong>Sunkaraboina Chandana</strong></td></tr>
    <tr><td>Hall Ticket No.</td><td>:</td><td><strong>402824504048</strong></td></tr>
    <tr><td>Class</td><td>:</td><td>B.Sc. III Year</td></tr>
    <tr><td>Branch</td><td>:</td><td>Computer Science</td></tr>
  </table>

  <div class="guide-section">
    <p><strong>Under the Guidance of:</strong></p>
    <p>Mrs. N. Shashikala, M.Tech., (Ph.D.)</p>
    <p>Assistant Professor, Dept. of Computer Science</p>
    <br/>
    <p><strong>Submitted to:</strong></p>
    <p>SP VenkataRamana, M.Sc., M.Phil.,</p>
    <p>Head of Department, Dept. of Computer Science</p>
  </div>

  <p class="academic-year">Academic Year: 2024 – 2025</p>
</div>


<!-- ══════════════════════════════════════════
     PAGE 2: CERTIFICATE
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Certificate</p>
  <div class="certificate-body">
    <p>This is to certify that the project work entitled</p>
    <p style="text-align:center;font-size:18px;font-weight:bold;color:#8b0057;margin:20px 0;">
      "SHE SHIELD"
    </p>
    <p>is a bonafide work done by</p>
    <p style="text-align:center;font-size:16px;font-weight:bold;color:#1a1a8c;margin:10px 0;">
      Sunkaraboina Chandana (Hall Ticket No: 402824504048)
    </p>
    <p>student of <strong>B.Sc. (Computer Science)</strong>, III Year, Nagarjuna Government College (Autonomous), Nalgonda, submitted in partial fulfillment of the requirements for the award of the degree of <strong>Bachelor of Science in Computer Science</strong>, for the academic year <strong>2024 – 2025</strong>.</p>

    <p style="margin-top:20px;">This project has been carried out by the candidate herself under the guidance of <strong>Mrs. N. Shashikala, M.Tech., (Ph.D.)</strong>, Assistant Professor, Department of Computer Science, and has not been submitted for the award of any other degree or diploma to any university/institution.</p>
  </div>
  <div class="certificate-signature">
    <div style="text-align:center;">
      <p>Mrs. N. Shashikala</p>
      <p style="font-weight:normal;font-size:12px;">(Project Guide)</p>
    </div>
    <div style="text-align:center;">
      <p>SP VenkataRamana</p>
      <p style="font-weight:normal;font-size:12px;">(Head of Department)</p>
    </div>
    <div style="text-align:center;">
      <p>Principal</p>
      <p style="font-weight:normal;font-size:12px;">Nagarjuna Govt. College</p>
    </div>
  </div>
</div>


<!-- ══════════════════════════════════════════
     PAGE 3: ACKNOWLEDGEMENT
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Acknowledgement</p>
  <div class="ack-body">
    <p>I wish to express my sincere gratitude to all those who extended their support and encouragement during the completion of this project.</p>

    <p>I am profoundly thankful to <strong>Mrs. N. Shashikala, M.Tech., (Ph.D.)</strong>, Assistant Professor, Department of Computer Science, Nagarjuna Government College, Nalgonda, for her invaluable guidance, continuous encouragement, and constructive suggestions throughout the course of this project. Her expertise and dedication were the driving force behind the completion of this work.</p>

    <p>I express my heartfelt gratitude to <strong>SP VenkataRamana, M.Sc., M.Phil.</strong>, Head of the Department of Computer Science, for providing the necessary facilities and encouragement to undertake this project.</p>

    <p>I am deeply grateful to the Principal of Nagarjuna Government College (Autonomous), Nalgonda, for providing a conducive academic environment and all the necessary support required for the project.</p>

    <p>I would like to extend my sincere thanks to all the faculty members of the Department of Computer Science for their constant motivation and support throughout the academic year.</p>

    <p>Last but not least, I extend my deepest appreciation to my parents and friends for their moral support, patience, and encouragement at every stage of this project.</p>

    <p style="margin-top: 40px; text-align: right;">
      <strong>Sunkaraboina Chandana</strong><br/>
      Hall Ticket No: 402824504048<br/>
      B.Sc. (Computer Science) III Year
    </p>
  </div>
</div>


<!-- ══════════════════════════════════════════
     PAGE 4: ABSTRACT
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Abstract</p>

  <p>Women's safety has emerged as one of the most pressing societal challenges in the modern world. With the rapid advancement of technology, particularly in Artificial Intelligence (AI), there exists a remarkable opportunity to create intelligent, proactive safety systems that can protect women in vulnerable situations.</p>

  <p><strong>She Shield</strong> is an AI-powered women's safety and protection web application designed to provide real-time emergency assistance, intelligent threat assessment, and instant location sharing. The application leverages Google's <strong>Gemini Generative AI</strong> to power a safety chatbot that interacts with users in real-time, assesses danger levels based on conversational context, and auto-triggers emergency protocols when required.</p>

  <p>The system is built using <strong>Next.js 16 (React)</strong> with TypeScript, offering a fast, server-side rendered, and fully responsive interface. The design follows a premium dark-mode aesthetic with smooth micro-animations powered by <strong>Framer Motion</strong>, ensuring an intuitive and accessible user experience even during stressful emergencies.</p>

  <p>Key features of She Shield include:</p>
  <ul>
    <li><strong>One-Tap SOS:</strong> Instantly captures the user's GPS coordinates via the browser Geolocation API and dispatches alerts.</li>
    <li><strong>Live Location Sharing:</strong> Automatically generates a Google Maps link and sends it to pre-configured emergency contacts via WhatsApp.</li>
    <li><strong>AI Safety Chatbot:</strong> A Gemini-powered conversational agent that monitors the user's safety status and escalates situations to emergency mode when threatening language is detected.</li>
    <li><strong>User Authentication:</strong> Secure login and registration system with form validation.</li>
    <li><strong>Settings Management:</strong> Users can configure their Gemini API Key and emergency WhatsApp contact number.</li>
  </ul>

  <p>The application is designed to be accessible on any device — desktop, tablet, or mobile — without requiring native app installation, making it universally available for women in need of immediate assistance.</p>

  <p><strong>Keywords:</strong> Women's Safety, Generative AI, Emergency SOS, Location Sharing, Next.js, Google Gemini, Web Application, Real-Time Protection, Chatbot.</p>
</div>


<!-- ══════════════════════════════════════════
     PAGE 5: INTRODUCTION
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Chapter 1: Introduction</p>

  <h3>1.1 Background</h3>
  <p>Personal safety, particularly for women, remains a critical concern across the globe. Despite advances in law enforcement and awareness campaigns, incidents of violence, harassment, and unsafe situations continue to rise. Traditional safety measures such as carrying a personal alarm or memorizing emergency numbers can be insufficient in situations where speed and discretion are paramount.</p>
  <p>The proliferation of smartphones and cloud computing has enabled the development of safety applications that can leverage GPS, real-time communication, and artificial intelligence to provide proactive protection. She Shield is a culmination of these technologies, bringing together a Generative AI assistant, live geolocation, and automated emergency notification into a single, elegant web application.</p>

  <h3>1.2 Problem Statement</h3>
  <p>Women in distress often face critical time constraints that prevent them from making phone calls or typing emergency messages. Existing safety applications either require dedicated hardware, specific operating systems, or lack intelligent situational awareness. There is a clear need for a platform-independent, AI-driven solution that:</p>
  <ul>
    <li>Requires minimal user interaction during an emergency.</li>
    <li>Can intelligently understand the severity of a situation.</li>
    <li>Can automatically notify trusted contacts with precise location data.</li>
    <li>Is accessible from any device with a web browser.</li>
  </ul>

  <h3>1.3 Objectives</h3>
  <ol>
    <li>To design and develop a modern, responsive web application for women's safety using Next.js.</li>
    <li>To integrate Google Gemini Generative AI to power an intelligent safety chatbot.</li>
    <li>To implement one-tap SOS with real-time GPS location capture and sharing via WhatsApp.</li>
    <li>To build a secure user authentication system (login/registration).</li>
    <li>To create a configurable settings system for personalizing emergency contact preferences.</li>
  </ol>

  <h3>1.4 Scope of the Project</h3>
  <p>The project covers the complete design and development of a full-stack web application. It includes the front-end interface, server-side API routes for AI integration and alert dispatching, and a configurable settings mechanism. The application is designed as a prototype that can be extended with a full database backend, SMS integration (Twilio), and dedicated mobile app wrappers in future versions.</p>
</div>


<!-- ══════════════════════════════════════════
     PAGE 6: SYSTEM ANALYSIS
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Chapter 2: System Analysis</p>

  <h3>2.1 Existing System</h3>
  <p>Current women's safety solutions include mobile applications like "Himmat Plus" (Delhi Police), "Shake2Safety", and "bSafe". These applications, while functional, have several notable limitations:</p>
  <ul>
    <li>They are platform-specific (Android/iOS), limiting accessibility.</li>
    <li>They lack AI-powered conversational assessment.</li>
    <li>They require extensive manual setup and user action during emergencies.</li>
    <li>Their interfaces are often outdated and non-intuitive.</li>
  </ul>

  <h3>2.2 Proposed System</h3>
  <p>She Shield overcomes these limitations by being a browser-based web application that works on any device with internet access. The proposed system includes:</p>
  <ul>
    <li>A <strong>Generative AI Chatbot</strong> (powered by Google Gemini 2.5 Flash) that contextually understands user messages and proactively detects danger.</li>
    <li>A <strong>One-Tap SOS</strong> mechanism using the browser's native Geolocation API.</li>
    <li>An <strong>automated WhatsApp sharing</strong> feature that sends a pre-formatted emergency message with a live Google Maps link.</li>
    <li>A clean, fast interface built on Next.js for near-instant page loads.</li>
  </ul>

  <h3>2.3 Feasibility Study</h3>
  <p><strong>Technical Feasibility:</strong> The project uses entirely open-source and freely available tools (Next.js, Tailwind CSS, Framer Motion, Lucide React). The Google Gemini API offers a free tier suitable for prototype deployment. Browser Geolocation and Web Share APIs are supported on all modern browsers.</p>
  <p><strong>Economic Feasibility:</strong> The entire development stack is free. Hosting can be done on Vercel's free tier. The only potential cost is the Gemini API key for heavy usage, which remains minimal.</p>
  <p><strong>Operational Feasibility:</strong> The interface is designed to be extremely simple. In an emergency, a user needs to perform only a single tap on the SOS button. The chatbot guides the user conversationally, requiring no technical expertise.</p>

  <h3>2.4 System Requirements</h3>
  <table class="data-table">
    <tr>
      <th>Requirement Type</th>
      <th>Specification</th>
    </tr>
    <tr><td>Operating System</td><td>Any (Windows, macOS, Linux, Android, iOS)</td></tr>
    <tr><td>Browser</td><td>Chrome 90+, Firefox 88+, Edge 90+, Safari 14+</td></tr>
    <tr><td>Runtime</td><td>Node.js 18.x or higher</td></tr>
    <tr><td>Package Manager</td><td>npm 9.x or higher</td></tr>
    <tr><td>Internet</td><td>Required for AI Chatbot and WhatsApp sharing</td></tr>
    <tr><td>Location Permission</td><td>Required for SOS GPS feature</td></tr>
  </table>
</div>


<!-- ══════════════════════════════════════════
     PAGE 7: SYSTEM DESIGN
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Chapter 3: System Design</p>

  <h3>3.1 Architecture Overview</h3>
  <p>She Shield follows the <strong>Next.js App Router</strong> architecture, which combines server-side rendering (SSR), static site generation (SSG), and API routes within a single unified framework. This eliminates the need for a separate backend server while providing full-stack capabilities.</p>

  <table class="data-table">
    <tr><th>Layer</th><th>Technology</th><th>Role</th></tr>
    <tr><td>Frontend UI</td><td>React 19 + Next.js 16</td><td>Renders pages and handles user interactions</td></tr>
    <tr><td>Styling</td><td>Tailwind CSS v4</td><td>Utility-first responsive styling system</td></tr>
    <tr><td>Animations</td><td>Framer Motion</td><td>Smooth transitions and micro-animations</td></tr>
    <tr><td>Icons</td><td>Lucide React</td><td>Consistent, clean SVG icon set</td></tr>
    <tr><td>AI Engine</td><td>Google Gemini 2.5 Flash</td><td>Powers the safety chatbot conversations</td></tr>
    <tr><td>API Routes</td><td>Next.js API Handlers</td><td>Handles /api/chat and /api/alert requests</td></tr>
    <tr><td>Location</td><td>Browser Geolocation API</td><td>Captures real-time GPS coordinates</td></tr>
    <tr><td>Communication</td><td>WhatsApp wa.me API</td><td>Sends emergency location link to contacts</td></tr>
  </table>

  <h3>3.2 File and Folder Structure</h3>
  <table class="data-table">
    <tr><th>Path</th><th>Description</th></tr>
    <tr><td>src/app/page.tsx</td><td>Landing / Home page</td></tr>
    <tr><td>src/app/dashboard/page.tsx</td><td>Main user dashboard with SOS + Chat</td></tr>
    <tr><td>src/app/login/page.tsx</td><td>User login page</td></tr>
    <tr><td>src/app/register/page.tsx</td><td>User registration page</td></tr>
    <tr><td>src/app/api/chat/route.ts</td><td>Gemini AI chatbot API handler</td></tr>
    <tr><td>src/app/api/alert/route.ts</td><td>SOS alert dispatch API handler</td></tr>
    <tr><td>src/components/SOSButton.tsx</td><td>Emergency SOS button component</td></tr>
    <tr><td>src/components/Chatbot.tsx</td><td>AI chatbot conversation component</td></tr>
    <tr><td>src/components/Navbar.tsx</td><td>Navigation bar component</td></tr>
    <tr><td>src/components/SettingsModal.tsx</td><td>Settings popup modal component</td></tr>
    <tr><td>src/app/globals.css</td><td>Global CSS and Tailwind configuration</td></tr>
  </table>

  <h3>3.3 Data Flow</h3>
  <p>The following describes the flow of an emergency SOS event:</p>
  <ol>
    <li>User presses the <strong>SOS Button</strong> on the Dashboard.</li>
    <li>The browser's Geolocation API is invoked to fetch precise GPS coordinates (Latitude, Longitude).</li>
    <li>A POST request is sent to <strong>/api/alert</strong> with the location data.</li>
    <li>The server processes the alert (logs the event, and in production, sends notifications).</li>
    <li>The application reads the saved emergency contact from <strong>localStorage</strong>.</li>
    <li>A WhatsApp URL is constructed in the format: <code>https://wa.me/&lt;phone&gt;?text=EMERGENCY! My location: https://maps.google.com?q=&lt;lat&gt;,&lt;lng&gt;</code></li>
    <li>The WhatsApp link is opened in a new browser tab, pre-filled and ready to send.</li>
  </ol>
</div>


<!-- ══════════════════════════════════════════
     PAGE 8: TECHNOLOGIES USED
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Chapter 4: Technologies Used</p>

  <h3>4.1 Next.js 16 (React Framework)</h3>
  <p>Next.js is an open-source React framework created by Vercel that enables server-side rendering, static site generation, and API routes within a single project. She Shield uses the App Router introduced in Next.js 13+, which allows file-based routing with React Server Components. It provides automatic code-splitting, optimized font loading, and image optimization out of the box, making it ideal for building production-ready web applications.</p>

  <h3>4.2 TypeScript</h3>
  <p>TypeScript is a statically typed superset of JavaScript that compiles to plain JavaScript. Its use in this project ensures type safety across all components and API routes, reducing runtime errors and improving developer experience. Type definitions are enforced for component props, API request/response bodies, and state management.</p>

  <h3>4.3 Tailwind CSS v4</h3>
  <p>Tailwind CSS is a utility-first CSS framework that enables rapid UI development by applying pre-designed utility classes directly in HTML/JSX. She Shield uses Tailwind v4's <code>@theme</code> configuration to define a custom design token system with a carefully curated pink-to-purple color palette, ensuring visual consistency throughout the application.</p>

  <h3>4.4 Framer Motion</h3>
  <p>Framer Motion is a production-ready animation library for React. It powers all dynamic UI elements in She Shield, including the hero section's staggered text animations, the SOS button's pulsing rings, chat message slide-in effects, settings modal entry/exit transitions, and the mobile navigation drawer animation.</p>

  <h3>4.5 Google Gemini API (Generative AI)</h3>
  <p>Google Gemini is a family of large language models (LLMs) developed by Google DeepMind. She Shield integrates Gemini 2.5 Flash via the <code>@google/genai</code> official SDK. The chatbot uses a carefully crafted system prompt instructing the model to act as an empathetic safety assistant. The model is trained to detect emergency keywords and trigger a special <code>[EMERGENCY_DETECTED]</code> signal that activates automatic alert protocols within the application.</p>

  <h3>4.6 Browser Geolocation API</h3>
  <p>The W3C Geolocation API is a standard web API that allows a browser-based application to request the user's physical location (GPS coordinates) with their consent. She Shield uses <code>navigator.geolocation.getCurrentPosition()</code> with high-accuracy mode enabled, providing latitude and longitude values accurate to within meters, which are then used to generate the Google Maps emergency link.</p>

  <h3>4.7 WhatsApp wa.me Deep Link</h3>
  <p>The WhatsApp Click-to-Chat feature allows any web page to construct a URL in the format <code>https://wa.me/&lt;phone&gt;?text=&lt;message&gt;</code> that, when clicked, opens WhatsApp with a pre-filled message to the specified phone number. She Shield uses this to instantly share the Google Maps location link with the user's pre-configured emergency contact, requiring only a single click to send.</p>
</div>


<!-- ══════════════════════════════════════════
     PAGE 9: IMPLEMENTATION
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Chapter 5: Implementation</p>

  <h3>5.1 SOS Button with Geolocation</h3>
  <p>The SOSButton component is the most critical safety feature. Upon activation, it transitions through four states: idle → loading → success → reset. During the loading state, it calls <code>navigator.geolocation.getCurrentPosition()</code> with the <code>enableHighAccuracy: true</code> flag. The resolved coordinates are then sent to the <code>/api/alert</code> API route and simultaneously used to construct the WhatsApp sharing link.</p>

  <h3>5.2 Gemini AI Chat API (/api/chat)</h3>
  <p>The <code>/api/chat</code> route is a server-side Next.js API handler. It receives the full conversation history from the client. It filters out system-level messages and formats the remaining user/assistant exchange as a structured prompt. This prompt, along with a detailed system persona instruction, is sent to the Gemini 2.5 Flash model. The API response is parsed to detect the emergency signal and a clean, user-readable message is returned to the client.</p>

  <h3>5.3 Settings & Configuration</h3>
  <p>User preferences — specifically the Gemini API Key and Emergency WhatsApp Contact — are stored in the browser's <code>localStorage</code>. This ensures settings persist across page refreshes without requiring a database. The SettingsModal component reads these values on open and writes them back on save. The Chatbot component reads the API key from localStorage and passes it in each request to <code>/api/chat</code>, allowing users to seamlessly plug in their own Gemini API keys.</p>

  <h3>5.4 Authentication Flow</h3>
  <p>The Login and Register pages provide a simulated authentication flow with form validation. The pages use React controlled inputs for email, password, and name fields. On form submission, a loading spinner is displayed while a simulated 1.5-second delay occurs (representing a backend authentication call), after which the user is redirected to the Dashboard. This flow is ready to be connected to a real authentication provider (e.g., NextAuth.js or Firebase Auth) in a production deployment.</p>

  <h3>5.5 Responsive Design</h3>
  <p>All pages and components are fully responsive using Tailwind CSS breakpoint utilities. The Dashboard switches from a two-column layout (SOS + Chat side by side) on desktop screens to a single-column stacked layout on mobile. The Navbar includes a mobile hamburger menu with animated slide-in/out behaviour powered by Framer Motion's <code>AnimatePresence</code>.</p>
</div>


<!-- ══════════════════════════════════════════
     PAGE 10: OUTPUT SCREENSHOTS
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Chapter 6: Output Screens</p>

  <h3>6.1 Home / Landing Page</h3>
  <p>The landing page welcomes users with a bold hero section featuring an animated gradient headline, a live status badge, and quick-access buttons to launch the app or learn more about its features.</p>
  <div class="screenshot-container">
    <img src="${homeImg}" alt="She Shield Home Page"/>
    <p class="screenshot-caption">Fig 6.1: She Shield - Home Page</p>
  </div>

  <h3 style="margin-top:30px;">6.2 User Login Page</h3>
  <p>The login page provides a clean, secure form for existing users to sign into their account and access the safety dashboard.</p>
  <div class="screenshot-container">
    <img src="${loginImg}" alt="Login Page"/>
    <p class="screenshot-caption">Fig 6.2: She Shield - Login Page</p>
  </div>
</div>

<div class="section">
  <h3>6.3 User Registration Page</h3>
  <p>New users can create an account by entering their full name, email address, and a secure password to activate all safety features.</p>
  <div class="screenshot-container">
    <img src="${registerImg}" alt="Register Page"/>
    <p class="screenshot-caption">Fig 6.3: She Shield - Register Page</p>
  </div>

  <h3 style="margin-top:30px;">6.4 Safety Dashboard</h3>
  <p>The main dashboard provides a centralized control center with the emergency SOS button on the left and the AI Safety Assistant chat panel on the right, both accessible with a single click.</p>
  <div class="screenshot-container">
    <img src="${dashImg}" alt="Dashboard Page"/>
    <p class="screenshot-caption">Fig 6.4: She Shield - Safety Dashboard</p>
  </div>
</div>

<div class="section">
  <h3>6.5 Emergency SOS Button</h3>
  <p>The SOS button features prominent pulsing ring animations to draw immediate attention. Upon pressing, it captures GPS coordinates and triggers the emergency alert and location sharing flow.</p>
  <div class="screenshot-container">
    <img src="${sosImg}" alt="SOS Button"/>
    <p class="screenshot-caption">Fig 6.5: She Shield - Emergency SOS Button (Active State)</p>
  </div>

  <h3 style="margin-top:30px;">6.6 Settings Modal</h3>
  <p>The settings panel allows users to configure their personal Gemini API Key and their emergency WhatsApp contact number with international country code.</p>
  <div class="screenshot-container">
    <img src="${settingsImg}" alt="Settings Modal"/>
    <p class="screenshot-caption">Fig 6.6: She Shield - Settings Configuration Panel</p>
  </div>
</div>


<!-- ══════════════════════════════════════════
     PAGE 11: CONCLUSION & FUTURE SCOPE
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">Chapter 7: Conclusion & Future Scope</p>

  <h3>7.1 Conclusion</h3>
  <p>The <strong>She Shield</strong> project successfully demonstrates the potential of combining modern web technologies with Generative Artificial Intelligence to address a critical real-world problem — women's safety. The application provides a robust, accessible, and intuitive platform that empowers women with instant emergency tools available on any device through a simple web browser.</p>
  <p>The integration of the <strong>Google Gemini 2.5 Flash</strong> model as a conversational safety assistant is a significant innovation, offering a more human and contextually-aware interaction compared to traditional rule-based alert systems. The application's architecture, built on <strong>Next.js 16</strong>, ensures scalability, performance, and ease of deployment.</p>
  <p>The live location sharing via WhatsApp eliminates the need for custom backend infrastructure for initial deployment, making the system immediately practical and deployable. The project serves as a strong proof-of-concept for AI-powered personal safety systems and lays a solid groundwork for a full production-scale application.</p>

  <h3>7.2 Future Scope</h3>
  <ul>
    <li><strong>Real-time Database Integration:</strong> Connect to Firebase Firestore or PostgreSQL to persist user profiles, emergency contacts, and incident history.</li>
    <li><strong>SMS/Call Alerts (Twilio):</strong> Integrate Twilio to send automated SMS messages and make emergency phone calls to contacts when SOS is triggered, for users who may not use WhatsApp.</li>
    <li><strong>AI Threat Detection via Camera:</strong> Use the device camera in conjunction with a vision AI model to detect threatening body language or objects and proactively alert without user input.</li>
    <li><strong>Automated Check-in Scheduler:</strong> Allow users to schedule check-ins at specific intervals. If a check-in is missed, the system automatically triggers a location share to emergency contacts.</li>
    <li><strong>Progressive Web App (PWA):</strong> Convert the web application into a PWA so it can be installed on a user's phone like a native app, with background notifications and offline capabilities.</li>
    <li><strong>Multi-Language Support:</strong> Add support for regional Indian languages (Telugu, Hindi, Tamil) to make the application accessible to a wider demographic.</li>
    <li><strong>Community Alert Map:</strong> Create an anonymized public map showing safety incident zones reported by She Shield users to help other women avoid high-risk areas.</li>
    <li><strong>Wearable Integration:</strong> Integrate with smartwatches and fitness bands to trigger SOS via a physical gesture, eliminating the need to reach for a phone.</li>
  </ul>
</div>


<!-- ══════════════════════════════════════════
     PAGE 12: REFERENCES / BIBLIOGRAPHY
══════════════════════════════════════════ -->
<div class="section">
  <p class="section-title">References</p>
  <ol style="font-size:13px;line-height:2.2;color:#222;">
    <li>Next.js Documentation. (2024). <em>App Router: Building Applications with Next.js.</em> Vercel Inc. Retrieved from https://nextjs.org/docs</li>
    <li>Google DeepMind. (2024). <em>Gemini API Documentation: Generative AI for Developers.</em> Google LLC. Retrieved from https://ai.google.dev/docs</li>
    <li>Tailwind Labs. (2024). <em>Tailwind CSS v4 Documentation.</em> Retrieved from https://tailwindcss.com/docs</li>
    <li>Framer. (2024). <em>Framer Motion: Production-ready Animations for React.</em> Retrieved from https://www.framer.com/motion</li>
    <li>Mozilla Developer Network. (2024). <em>Geolocation API.</em> Retrieved from https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API</li>
    <li>WhatsApp. (2024). <em>Click-to-Chat API Documentation.</em> Meta Platforms, Inc. Retrieved from https://faq.whatsapp.com/5913398998672934</li>
    <li>Lucide. (2024). <em>Lucide React Icon Library.</em> Retrieved from https://lucide.dev/icons</li>
    <li>Sharma, A., & Gupta, R. (2021). <em>A Survey on Women Safety Applications and Emergency Alert Systems.</em> International Journal of Computer Applications, 183(12), 1–6.</li>
    <li>NCRB. (2023). <em>Crime in India Report 2022.</em> National Crime Records Bureau, Ministry of Home Affairs, Government of India.</li>
    <li>Chen, X., & Wang, Z. (2023). <em>Leveraging Large Language Models for Context-Aware Emergency Response Systems.</em> Proceedings of the IEEE Conference on AI for Social Good, 78–85.</li>
  </ol>
</div>

</body>
</html>`;

async function generatePDF() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setContent(html, { waitUntil: 'networkidle0' });
  
  const outputPath = 'D:\\bus recruitment\\She_Shield_Project_Report_Chandana.pdf';
  
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '1.5cm', bottom: '1.5cm', left: '2cm', right: '2cm' }
  });
  
  await browser.close();
  console.log('✅ PDF generated successfully at:', outputPath);
}

generatePDF().catch(err => {
  console.error('❌ Error generating PDF:', err);
  process.exit(1);
});
