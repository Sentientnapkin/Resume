export const experience = [
  {
    company: "UC Berkeley",
    role: "Course Staff, Intro to Robotics",
    description: "I develop assignments, lead weekly homework sessions and grade work for 200+ students in EECS C106A.",
    date: "Aug 2026 - Present"
  },
  {
    company: "UC Berkeley MSC Lab",
    role: "Undergraduate Researcher",
    description: "I tested how well simulations capture the way robot hands manipulate objects, and worked on extending UniLab to different robot arms.",
    date: "Sep 2026 - Dec 2026"
  },
  {
    company: "Google",
    role: "Software Engineer Intern",
    description: "I built a new way to verify Google sign-ins over SMS, from the backend integration to the screens people use to sign in.",
    date: "May 2026 - Aug 2026"
  },
  {
    company: "NextEra Energy",
    role: "Technical Project Manager",
    description: "I led five engineers building a tool that tracks renewable energy regulations and emails reports, cutting manual research time by 75%.",
    date: "Sep 2025 - Jan 2026"
  },
  {
    company: "Google",
    role: "Associate Software Developer Intern",
    description: "I built a change history for an internal performance tool that handles over 10,000 records each quarter.",
    date: "May 2025 - Aug 2025"
  },
  {
    company: "Lenovo",
    role: "Software Development Research Contractor",
    description: "I led a 12-week study of how AI tools affected development time across three features.",
    date: "Spring 2025"
  },
  {
    company: "AMD",
    role: "Full-Stack Engineering Contractor",
    description: "I built a search tool for legal discovery that cut retrieval time by 60% across more than 50 cases.",
    date: "Fall 2024"
  }
]

export const community = [
  {
    company: "UpSync Consulting",
    role: "Vice President of Projects",
    date: "Sep 2025 - Present",
    description: "Leading delivery of 5 client projects valued at $100,000 while managing 12 strategy and technical PMs. Engineered sourcing automation that processes about 10,000 emails weekly and reduces manual effort by 70%."
  },
  {
    company: "Mighty Coders",
    role: "Volunteer Instructor",
    date: "2023",
    description: "Taught coding to 20 students from underrepresented backgrounds in Python, C#, and JavaScript."
  }
]

export const projects = [
  {
    id: "animal-transformations",
    title: "Dynamic Animal Transformations",
    description: "What if a football player turned into the team mascot mid-play? We tracked faces and bodies, warped meshes and used video generation to keep the animal moving with the player.",
    date: "Fall 2026",
    course: "CS 180",
    links: {
      live: "https://sentientnapkin.github.io/180_final_project/website/",
      github: "https://github.com/Sentientnapkin/180_final_project"
    }
  },
  {
    id: "drone-vio",
    title: "Compute-Aware Visual-Inertial Odometry",
    description: "We combined a Kalman filter with a small neural network to track a drone on a tight compute budget. Our general model averaged 0.436 m of trajectory error across 37 flights.",
    date: "Fall 2026",
    course: "EECS 116",
    links: {
      live: "/reports/drone-vio.pdf"
    }
  },
  {
    id: "chess",
    title: "Can a model learn new chess rules?",
    description: "We tested whether a model could infer unfamiliar chess rules from examples. On variants it hadn’t seen in training, a simple piece counter beat our fine-tuned Qwen model.",
    date: "Fall 2026",
    course: "CS 182",
    links: {
      live: "/reports/chess.pdf",
      github: "https://github.com/anushar27/cs182-chess"
    }
  },
  {
    id: "rl-residual-project",
    title: "Residual RL for robot arms",
    description: "I trained SmolVLA on my own demonstrations and added a second policy to correct its movements. Splitting the task into four stages raised reward classifier accuracy from 74.3% to 82.5%.",
    date: "Summer 2026",
    links: {
      live: "/blog/rl-posttraining"
    }
  },
  {
    id: "tiltrotor-uav-control",
    title: "Tiltrotor UAV Control",
    description: "Implemented and tested custom control loops in simulation for overactuated tiltrotor drone verifying full SE(3) capabilities. Wrote ROS2 nodes and updated PX4 firmware to enable drone allocation matrix to properly identify physical geometry for flight.",
    date: "Spring 2026",
    links: {
      live: "https://sites.google.com/berkeley.edu/tiltrotor-uav-control/home"
    }
  },
  {
    id: "162-project-work",
    title: "Operating Systems Coursework Projects",
    description: "Built Pintos OS kernel in a team of 4: syscall interface, priority-based thread scheduler, cached extensible file system with indirect/double-indirect addressing. Also implemented Raft consensus and MapReduce in Rust.",
    date: "Spring 2026",
    links: {}
  },
  {
    id: "lerobot-dataset-viz",
    title: "LeRobot Dataset Visualizer",
    description: "Built an interactive dataset visualization tool for LeRobot imitation learning datasets. Enables researchers to explore and analyze robot demonstration data, inspect episode trajectories, and validate training data quality before model training.",
    date: "2026",
    links: {
      live: "https://lerobotdataseteval.streamlit.app/"
    }
  },
  {
    id: "risc-v-cpu",
    title: "RISC-V CPU Design",
    description: "Built a functional CPU in Logisim executing real RISC-V instructions. Designed finite state machine for control logic, implemented ALU with 16 operations, and engineered memory hierarchy with partial load/store support. The CPU successfully runs assembly programs including matrix operations and recursive algorithms.",
    date: "2025",
    links: {}
  },
  {
    id: "frc-robotics",
    title: "FRC Competition Robotics",
    description: "Directed 40-member competition robotics team as Build Manager. Coordinated cross-functional subteams for robot construction. Implemented computer vision-enabled precision targeting system with OpenCV and PID control. Built omnidirectional drivetrain with dynamic balancing.",
    date: "2023-2024",
    links: {}
  },
  {
    id: "resourcify",
    title: "Resourcify",
    description: "React Native app helping refugees navigate Bay Area resources. Architected Firebase backend with geolocation queries and real-time updates. Built in collaboration with Pleasanton Muslim Community Center to identify real community needs.",
    date: "2022-2023",
    links: {
      github: "https://github.com/ResourcifyORG/ResourcifyApp.git"
    }
  },
  {
    id: "hadrians-library",
    title: "Hadrian's Library",
    description: "School-wide note-sharing platform with role-based access control. Implemented authentication flow, real-time collaborative editing, and efficient Firestore queries.",
    date: "2023",
    links: {
      github: "https://github.com/Sentientnapkin/note-sharing.git"
    }
  },
  {
    id: "evolution-simulator",
    title: "Evolution Simulator",
    description: "Interactive visualization of microevolutionary processes using genetic algorithms. Simulates selection, drift, and mutation with real-time graphing.",
    date: "2023",
    links: {
      github: "https://github.com/Sentientnapkin/MicroevolutionaryProcesses.git"
    }
  },
  {
    id: "nfl-predictor",
    title: "NFL Fantasy Predictor",
    description: "Regression model predicting fantasy football scores. Feature engineering with rolling averages, opponent strength metrics, and weather data. Trained on 5 seasons of historical data.",
    date: "2023",
    links: {
      github: "https://github.com/Sentientnapkin/NFL_Model.git"
    }
  }
]

export const courses = [
  { code: 'CS 61A', name: 'Structure & Interpretation', link: 'https://cs61a.org/' },
  { code: 'CS 61B', name: 'Data Structures', link: 'https://sp25.datastructur.es/' },
  { code: 'CS 61C', name: 'Machine Structures', link: 'https://cs61c.org/' },
  { code: 'CS 70', name: 'Discrete Math', link: 'https://www.eecs70.org/' },
  { code: 'EECS 16A/B', name: 'Circuits & Devices', link: 'https://eecs16a.org/' },
  { code: 'EE 120', name: 'Signals & Systems', link: 'https://www2.eecs.berkeley.edu/Courses/EECS120/' },
  { code: 'CS 170', name: 'Algorithms & Complexity', link: 'https://cs170.org/' },
  { code: 'CS 162', name: 'Operating Systems', link: 'https://cs162.org/' },
  { code: 'EECS C106A', name: 'Robotics', link: 'https://www2.eecs.berkeley.edu/Courses/EECSC106A/' },
  { code: 'EECS C106B', name: 'Robotic Manipulation and Interaction', link: 'https://www2.eecs.berkeley.edu/Courses/EECSC106B/' },
  { code: 'CS 194-198', name: 'Networks: Models, Processes & Algorithms', link: 'https://people.eecs.berkeley.edu/~borgs/CS194-198/' },
  { code: 'CS 182', name: 'Deep Learning', link: 'https://www2.eecs.berkeley.edu/Courses/CS182/' },
  { code: 'CS 185', name: 'Deep Reinforcement Learning, Decision Making, and Control', link: 'https://www2.eecs.berkeley.edu/Courses/CS185/' },
  { code: 'CS 180', name: 'Computer Vision', link: 'https://www2.eecs.berkeley.edu/Courses/CS180/' },
  { code: 'EECS 116', name: 'Learning-Based Navigation for Physical AI', link: 'https://www2.eecs.berkeley.edu/Courses/EECS116/' }
]
