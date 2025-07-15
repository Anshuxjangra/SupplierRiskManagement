import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import '../Style/faq.css'; // Make sure this path is correct

const questions = [
  {
    title: "What is Smart Manufacturing?",
    content: (
      <>
        <strong>Overview</strong>
        <p>Definition: Smart manufacturing integrates advanced technologies and data analytics into manufacturing processes.</p>
        <p>Importance: Discuss its role in modernizing production, improving efficiency, and enabling real-time decision-making.</p>
        <strong>Key Components</strong>
        <ul>
          <li><strong>Internet of Things (IoT)</strong>: Connected devices that gather and share data.</li>
          <li><strong>Artificial Intelligence (AI)</strong>: Machine learning algorithms that analyze data for insights.</li>
          <li><strong>Robotics</strong>: Automation technologies that perform tasks traditionally done by humans.</li>
        </ul>
      </>
    )
  },
  {
    title: "Benefits of Smart Manufacturing",
    content: (
      <>
        <strong>Increased Efficiency</strong>
        <p>Automation of repetitive tasks reduces time and labor costs.</p>
        <p>Improved workflow management through real-time data analysis.</p>
        <strong>Cost Reduction</strong>
        <p>Streamlining operations leads to lower overhead costs.</p>
        <p>Predictive maintenance reduces downtime and repair costs.</p>
        <strong>Enhanced Product Quality</strong>
        <p>Real-time monitoring systems ensure consistent quality control.</p>
        <p>Rapid feedback loops allow for quick adjustments in production.</p>
      </>
    )
  },
  {
    title: "Key Technologies Driving Smart Manufacturing",
    content: (
      <>
        <strong>IoT (Internet of Things)</strong>
        <p>Explanation of how IoT devices monitor equipment and track production processes.</p>
        <strong>Artificial Intelligence</strong>
        <p>Use cases for AI in predictive maintenance, quality assurance, and supply chain optimization.</p>
        <strong>Robotics and Automation</strong>
        <p>Description of robotic systems and their applications in assembly lines and logistics.</p>
        <strong>Big Data Analytics</strong>
        <p>Importance of data analytics in making informed decisions and optimizing processes.</p>
      </>
    )
  },
  {
    title: "Case Studies: Successful Implementations",
    content: (
      <>
        <strong>Company A: Automotive Manufacturer</strong>
        <p>Overview of technologies implemented and results achieved (e.g., efficiency gains, cost savings).</p>
        <strong>Company B: Consumer Goods Producer</strong>
        <p>Highlights of smart manufacturing practices that improved product quality and customer satisfaction.</p>
        <strong>Company C: Electronics Manufacturer</strong>
        <p>Lessons learned from their smart manufacturing journey and metrics of success.</p>
      </>
    )
  },
  {
    title: "Overcoming Challenges in Smart Manufacturing",
    content: (
      <>
        <strong>Common Barriers</strong>
        <p>Resistance to change from employees and management.</p>
        <p>High initial investment costs and budget constraints.</p>
        <strong>Strategies for Success</strong>
        <p>Phased implementation: Starting small and scaling up.</p>
        <p>Employee engagement: Involving staff in the transition process.</p>
        <strong>Tools and Resources</strong>
        <p>Recommended technologies and platforms to facilitate the transition.</p>
      </>
    )
  },
  {
    title: "The Future of Smart Manufacturing",
    content: (
      <>
        <strong>Emerging Trends</strong>
        <p>Overview of trends such as digital twins, augmented reality, and advanced analytics.</p>
        <strong>Predictions</strong>
        <p>Expected advancements in AI and automation technologies over the next decade.</p>
        <strong>Industry Impact</strong>
        <p>How these changes will reshape various sectors and their manufacturing processes.</p>
      </>
    )
  },
  {
    title: "Cybersecurity in Smart Manufacturing",
    content: (
      <>
        <strong>Importance of Cybersecurity</strong>
        <p>Discuss the risks associated with connected devices and the potential impact of cyber threats.</p>
        <strong>Best Practices</strong>
        <p>Recommendations for securing networks, such as regular software updates and employee training.</p>
        <strong>Case Studies</strong>
        <p>Examples of companies that successfully managed cyber threats in their manufacturing processes.</p>
      </>
    )
  },
  {
    title: "Sustainability Through Smart Manufacturing",
    content: (
      <>
        <strong>Eco-Friendly Practices</strong>
        <p>How smart manufacturing reduces waste and optimizes resource usage.</p>
        <strong>Regulatory Compliance</strong>
        <p>Overview of environmental regulations that smart manufacturing helps meet.</p>
        <strong>Future Sustainability Goals</strong>
        <p>Aligning smart manufacturing strategies with corporate sustainability initiatives.</p>
      </>
    )
  },
  {
    title: "Integrating Smart Manufacturing with Supply Chain Management",
    content: (
      <>
        <strong>Real-Time Data Benefits</strong>
        <p>How real-time data enhances visibility and coordination across the supply chain.</p>
        <strong>Collaborative Tools</strong>
        <p>Overview of platforms that facilitate collaboration between manufacturers and suppliers.</p>
        <strong>Case Examples</strong>
        <p>Success stories of companies that improved their supply chain through smart manufacturing.</p>
      </>
    )
  },
  {
    title: "Training the Workforce for Smart Manufacturing",
    content: (
      <>
        <strong>Skills Required</strong>
        <p>Key skills necessary for employees in a smart manufacturing environment (e.g., data literacy, technical skills).</p>
        <strong>Training Programs</strong>
        <p>Recommended resources for upskilling employees, including online courses and certifications.</p>
        <strong>Continuous Learning</strong>
        <p>Importance of ongoing education and adaptability in a rapidly changing technological landscape.</p>
      </>
    )
  },
];

export default function Faq() {
    return (
      <div style={{ backgroundColor: "white" }} className="row py-2 mb-5">
        <div className="col-md-12 p-0">
          <h1 className='m-5' style={{ color: "#0F2634", fontFamily: 'Playfair Display',fontWeight:700 }}>Frequently Asked Questions</h1>
          <div style={{ backgroundColor: "white" }} className="RightSection">
            {questions.map((question, index) => (
              <Accordion key={index} style={{ minWidth: "80%", fontFamily: "Manrope, sans-serif", textAlign: "left" }}>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{color : "#fff"}} />}
                  aria-controls={`panel${index + 1}-content`}
                  id={`panel${index + 1}-header`}
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  {question.title}
                </AccordionSummary>
                <AccordionDetails style={{ fontFamily: "Manrope, sans-serif" }}>
                  {question.content}
                </AccordionDetails>
              </Accordion>
            ))}
          </div>
        </div>
      </div>
    );
  }