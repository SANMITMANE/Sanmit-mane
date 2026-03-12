export const reportContent = {
  studentName: "Sanmit Mane",
  role: "Vulnerability Assessment Intern",
  objective: "Identify, analyze, and document security weaknesses in systems to reduce organizational risk.",
  course: "Bachelor of Science in Cybersecurity / Information Technology",
  subject: "OJT-1 Internship",
  organization: "CyberGuard Solutions Lab (Simulated Environment)",
  
  introduction: {
    title: "Introduction",
    content: "Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These cyberattacks are usually aimed at accessing, changing, or destroying sensitive information; extorting money from users; or interrupting normal business processes. Vulnerability Assessment (VA) is a critical component of a proactive cybersecurity strategy. It involves a systematic review of security weaknesses in an information system. It evaluates if the system is susceptible to any known vulnerabilities, assigns severity levels to those vulnerabilities, and recommends remediation or mitigation, if and whenever needed. Identifying system weaknesses before attackers do is paramount in modern infrastructure to prevent data breaches and maintain organizational integrity."
  },

  jobRole: {
    title: "Job Role and Responsibilities",
    description: "As a Vulnerability Assessment Intern, the primary focus is on the identification and documentation of security flaws within a controlled environment. The role serves as the first line of defense in the vulnerability management lifecycle.",
    responsibilities: [
      "Conducting automated and manual vulnerability scans across network assets.",
      "Analyzing scan results to differentiate between true positives and false positives.",
      "Assessing the risk and impact of identified vulnerabilities using CVSS (Common Vulnerability Scoring System) metrics.",
      "Documenting findings in comprehensive technical reports for stakeholders.",
      "Providing actionable remediation recommendations to system administrators.",
      "Assisting in the verification of patches and security configuration fixes."
    ]
  },

  tools: {
    title: "Tools and Technologies Used",
    items: [
      {
        name: "Kali Linux",
        description: "The primary operating system used for penetration testing and security auditing. It comes pre-installed with numerous security tools."
      },
      {
        name: "Nmap (Network Mapper)",
        description: "An open-source tool for network discovery and security auditing. Used to identify active hosts, open ports, and services running on the network."
      },
      {
        name: "Nessus / OpenVAS",
        description: "Industry-standard vulnerability scanners used to perform deep inspections of systems to find known security flaws and configuration issues."
      },
      {
        name: "Linux / Windows Systems",
        description: "Target environments used for testing, including Ubuntu Server and Windows 10/11 Enterprise editions to simulate real-world corporate infrastructure."
      },
      {
        name: "Metasploit Framework",
        description: "Used in a controlled manner to verify the exploitability of certain vulnerabilities (Proof of Concept)."
      }
    ]
  },

  assignment1: {
    title: "Assignment 1: Vulnerability Scanning and Result Review",
    problemStatement: "The objective was to perform a comprehensive network-based vulnerability scan on a target subnet (192.168.1.0/24) to identify outdated services and misconfigurations.",
    description: "Vulnerability scanning is the automated process of identifying security holes and software vulnerabilities in computer systems, networks, and applications. It is a non-intrusive way to find potential entry points for attackers.",
    steps: [
      "Network Discovery: Used Nmap to identify active hosts on the subnet.",
      "Service Enumeration: Performed version detection (-sV) to identify software versions.",
      "Vulnerability Scanning: Configured and launched a Nessus 'Advanced Scan' against identified targets.",
      "Result Aggregation: Collected and exported the scan results into a structured format.",
      "Initial Review: Filtered results by severity (Critical, High, Medium, Low)."
    ],
    vulnerabilities: [
      { id: "VULN-001", name: "MS17-010 (EternalBlue)", severity: "Critical", host: "192.168.1.15", status: "Open" },
      { id: "VULN-002", name: "SSH Weak MAC Algorithms", severity: "Medium", host: "192.168.1.20", status: "Open" },
      { id: "VULN-003", name: "Apache HTTP Server Outdated (2.4.41)", severity: "High", host: "192.168.1.22", status: "Open" },
      { id: "VULN-004", name: "ICMP Timestamp Request", severity: "Low", host: "192.168.1.10", status: "Open" },
      { id: "VULN-005", name: "SMB Signing Not Required", severity: "Medium", host: "192.168.1.15", status: "Open" }
    ],
    summary: "The scan detected 1 Critical, 1 High, 2 Medium, and 1 Low severity vulnerabilities. The presence of MS17-010 indicates a severe risk of remote code execution (RCE) within the network."
  },

  assignment2: {
    title: "Assignment 2: Vulnerability Analysis and Risk Explanation",
    vulnerabilities: [
      {
        name: "MS17-010 (EternalBlue)",
        description: "A critical vulnerability in Microsoft's implementation of the SMBv1 protocol that allows remote attackers to execute arbitrary code via specially crafted packets.",
        exploitation: "Attackers send malformed packets to the SMBv1 port (445). If successful, the attacker gains SYSTEM-level access without authentication.",
        impact: {
          confidentiality: "High - Full access to all data on the system.",
          integrity: "High - Attacker can modify or delete any file.",
          availability: "High - Attacker can crash the system or deploy ransomware (e.g., WannaCry)."
        },
        risk: "Critical (CVSS 10.0)"
      },
      {
        name: "Apache HTTP Server Outdated (2.4.41)",
        description: "The version of Apache running is vulnerable to several flaws, including path traversal and remote code execution in specific configurations.",
        exploitation: "Exploiting known CVEs (like CVE-2021-41773) associated with older versions to read sensitive files outside the web root.",
        impact: {
          confidentiality: "High - Exposure of configuration files and source code.",
          integrity: "Medium - Potential to modify web content if write permissions exist.",
          availability: "Low - Minimal direct impact on uptime unless combined with DoS."
        },
        risk: "High (CVSS 7.5)"
      },
      {
        name: "SSH Weak MAC Algorithms",
        description: "The SSH server is configured to allow weak Message Authentication Code (MAC) algorithms like MD5 or 96-bit HMACs.",
        exploitation: "A man-in-the-middle (MITM) attacker could potentially recover plaintext from encrypted SSH sessions using side-channel attacks.",
        impact: {
          confidentiality: "Medium - Potential session hijacking or data leakage.",
          integrity: "Medium - Potential for data modification in transit.",
          availability: "None - No impact on service availability."
        },
        risk: "Medium (CVSS 4.3)"
      }
    ]
  },

  assignment3: {
    title: "Assignment 3: Remediation Recommendation",
    remediations: [
      {
        vulnerability: "MS17-010 (EternalBlue)",
        steps: [
          "Apply security update KB4012598 immediately.",
          "Disable SMBv1 protocol globally via Group Policy or Registry.",
          "Restrict port 445 access to trusted administrative hosts only."
        ],
        bestPractices: "Implement a robust patch management lifecycle and use network segmentation to isolate legacy systems."
      },
      {
        vulnerability: "Apache HTTP Server Outdated",
        steps: [
          "Upgrade Apache HTTP Server to the latest stable version (e.g., 2.4.58+).",
          "Remove unnecessary modules and follow the 'Principle of Least Privilege' for the service account.",
          "Implement a Web Application Firewall (WAF) to filter malicious traffic."
        ],
        bestPractices: "Regularly audit web server configurations and use automated tools to track software versions."
      },
      {
        vulnerability: "SSH Weak MAC Algorithms",
        steps: [
          "Modify /etc/ssh/sshd_config to explicitly define strong MACs (e.g., hmac-sha2-512, hmac-sha2-256).",
          "Restart the SSH service to apply changes.",
          "Disable older SSH protocol versions (ensure 'Protocol 2' is set)."
        ],
        bestPractices: "Use SSH keys instead of passwords and implement Fail2Ban to prevent brute-force attacks."
      }
    ]
  },

  assignment4: {
    title: "Assignment 4: Vulnerability Assessment Summary Report",
    status: "The overall security posture of the tested environment is 'At Risk'. While most systems are patched, the presence of legacy protocols (SMBv1) and outdated web services presents a significant attack surface.",
    highRiskAreas: [
      "Legacy Windows systems running unpatched SMB services.",
      "Public-facing web servers with known version-specific vulnerabilities.",
      "Internal network services using deprecated cryptographic algorithms."
    ],
    recommendations: [
      "Establish a monthly vulnerability scanning schedule.",
      "Prioritize 'Critical' and 'High' severity patches within a 48-hour window.",
      "Conduct regular employee training on social engineering and password hygiene.",
      "Perform a full penetration test annually to validate the effectiveness of the VA program."
    ]
  },

  useCase: {
    title: "Use Case: Detecting and Remediating System Vulnerabilities",
    actors: ["Security Intern", "System Administrator", "Vulnerability Scanner"],
    objective: "To identify and fix a critical RCE vulnerability in a production server before it is exploited.",
    workflow: [
      "The Security Intern initiates a scheduled scan using Nessus.",
      "The Scanner identifies an unpatched Windows Server (MS17-010).",
      "The Intern analyzes the risk and creates a high-priority ticket.",
      "The System Administrator receives the ticket and verifies the patch requirement.",
      "The Administrator applies the patch and restarts the server during a maintenance window.",
      "The Intern performs a follow-up scan to confirm the vulnerability is closed."
    ],
    outcome: "The critical vulnerability is remediated, reducing the risk of ransomware infection by 90% for that specific asset."
  },

  learningOutcomes: [
    "Proficiency in using industry-standard tools like Nmap and Nessus for security auditing.",
    "Deep understanding of the CVSS framework and how to prioritize risks based on business impact.",
    "Ability to translate complex technical findings into actionable remediation steps for non-technical stakeholders.",
    "Enhanced technical writing skills through the creation of professional security reports.",
    "Practical experience in Linux administration and network security configuration."
  ],

  conclusion: "The OJT-1 internship as a Vulnerability Assessment Intern has been a transformative experience. It highlighted the critical importance of proactive security measures in an era of increasing cyber threats. By systematically identifying and remediating weaknesses, organizations can significantly harden their defenses. This internship has provided a solid foundation in cybersecurity operations and has reinforced the commitment to pursuing a career in information security."
};
