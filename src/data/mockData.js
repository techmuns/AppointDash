const functions = [
  "Board",
  "Finance",
  "Legal & Compliance",
  "Technology",
  "Operations",
  "Sales",
  "People & Culture",
  "Risk & Governance",
];

const locations = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Pune",
  "Hyderabad",
  "Chennai",
];

const appointmentTypes = [
  "Executive Appointment",
  "Board Appointment",
  "Whole-Time Appointment",
  "Executive Appointment",
  "Board Appointment",
  "Executive Appointment",
  "Leadership Appointment",
  "Executive Appointment",
];

const appointmentNames = [
  "Ananya Rao",
  "Rohan Mehta",
  "Diya Menon",
  "Karan Malhotra",
  "Ishita Kulkarni",
  "Vikram Bedi",
  "Meera Nair",
  "Sahil Kapoor",
];

const resignationNames = [
  "Prerna Shah",
  "Amit Tiwari",
  "Nidhi Chopra",
  "Harsh Vora",
  "Tanvi Arora",
  "Gaurav Sethi",
  "Neha Sinha",
  "Rahul Dutta",
];

const terminationNames = [
  "Sonia Ghosh",
  "Deepak Khanna",
  "Kriti Bansal",
  "Varun Das",
  "Sneha Verma",
  "Mohit Jain",
  "Aarti Iyer",
  "Yash Wagle",
];

const retirementNames = [
  "Rajiv Bhatt",
  "Seema Pillai",
  "Ajay Narang",
  "Kalpana Reddy",
  "Mukesh Sharma",
  "Lata Deshpande",
  "Nirmal Singh",
  "Veena Chatterjee",
];

const appointingAuthorities = [
  "Board of Directors",
  "Nomination & Remuneration Committee",
  "Chairperson",
  "Managing Director",
  "Audit Committee",
  "Group CEO",
  "Executive Committee",
  "Promoter Board",
];

const roleCategoryByFunction = {
  Board: "Board-Level Executive",
  Finance: "Key Managerial Personnel",
  "Legal & Compliance": "Compliance Leadership",
  Technology: "CXO Leadership",
  Operations: "Senior Leadership",
  Sales: "Senior Leadership",
  "People & Culture": "CXO Leadership",
  "Risk & Governance": "Governance Leadership",
};

const designationByFunction = {
  Board: [
    "Managing Director",
    "Whole-Time Director",
    "Executive Director",
    "Independent Director",
  ],
  Finance: [
    "Chief Financial Officer",
    "Group Financial Controller",
    "Treasury Head",
    "VP Finance",
  ],
  "Legal & Compliance": [
    "Company Secretary",
    "Chief Compliance Officer",
    "General Counsel",
    "Governance Head",
  ],
  Technology: [
    "Chief Technology Officer",
    "Chief Information Officer",
    "Chief Product Officer",
    "VP Engineering",
  ],
  Operations: [
    "Chief Operating Officer",
    "Operations Director",
    "Supply Chain Director",
    "Business Excellence Head",
  ],
  Sales: [
    "Chief Revenue Officer",
    "Sales Director",
    "Commercial Head",
    "Regional Business Head",
  ],
  "People & Culture": [
    "Chief Human Resources Officer",
    "Chief People Officer",
    "People Director",
    "Talent Strategy Head",
  ],
  "Risk & Governance": [
    "Chief Risk Officer",
    "Internal Audit Director",
    "Governance Officer",
    "Risk & Controls Head",
  ],
};

const appointmentDates = [
  "2025-05-14",
  "2025-06-18",
  "2025-07-09",
  "2025-08-22",
  "2025-09-16",
  "2025-11-07",
  "2026-01-21",
  "2026-03-12",
];

const resignationDates = [
  "2025-05-28",
  "2025-06-26",
  "2025-08-03",
  "2025-09-25",
  "2025-11-18",
  "2026-01-09",
  "2026-02-23",
  "2026-04-11",
];

const terminationDates = [
  "2025-05-19",
  "2025-07-01",
  "2025-08-14",
  "2025-10-03",
  "2025-11-29",
  "2026-01-15",
  "2026-03-04",
  "2026-04-18",
];

const retirementDates = [
  "2025-05-31",
  "2025-07-18",
  "2025-09-12",
  "2025-10-27",
  "2025-12-08",
  "2026-01-28",
  "2026-03-16",
  "2026-04-24",
];

const terminationReasons = [
  "Board-directed role closure after restructuring",
  "Governance breach",
  "Leadership performance review outcome",
  "Strategic role consolidation",
  "Compliance lapse",
  "Business unit closure",
  "Conduct matter",
  "Transition after board review",
];

const resignationReasons = [
  "Accepted another board mandate",
  "Strategic career move",
  "Relocation",
  "Transition to advisory portfolio",
  "Promoter-led succession change",
  "Retained for independent consulting",
  "Personal priorities",
  "New entrepreneurial venture",
];

const companyCatalog = [
  {
    id: "munshot-tech",
    name: "Munshot Technologies",
    sector: "Technology Services",
    headquarters: "Bengaluru",
    totalEmployees: 18,
    previousHeadcount: 17,
    activeEmployees: 15,
    accent: "brand.blue",
    baselines: {
      appointments: 2,
      resignations: 1,
      terminations: 1,
      retirements: 1,
      attritionRate: 5.9,
      upcomingRetirements: 1,
      netChange: -1,
    },
  },
  {
    id: "astra-mfg",
    name: "Astra Manufacturing Ltd.",
    sector: "Industrial Manufacturing",
    headquarters: "Pune",
    totalEmployees: 22,
    previousHeadcount: 21,
    activeEmployees: 18,
    accent: "brand.teal",
    baselines: {
      appointments: 2,
      resignations: 1,
      terminations: 1,
      retirements: 1,
      attritionRate: 4.8,
      upcomingRetirements: 2,
      netChange: -1,
    },
  },
  {
    id: "nova-retail",
    name: "Nova Retail Group",
    sector: "Retail & Consumer",
    headquarters: "Mumbai",
    totalEmployees: 19,
    previousHeadcount: 18,
    activeEmployees: 15,
    accent: "brand.emerald",
    baselines: {
      appointments: 1,
      resignations: 2,
      terminations: 1,
      retirements: 1,
      attritionRate: 6.7,
      upcomingRetirements: 1,
      netChange: -3,
    },
  },
  {
    id: "zenith-finserv",
    name: "Zenith Finserv",
    sector: "Financial Services",
    headquarters: "Mumbai",
    totalEmployees: 16,
    previousHeadcount: 15,
    activeEmployees: 13,
    accent: "brand.amber",
    baselines: {
      appointments: 1,
      resignations: 1,
      terminations: 1,
      retirements: 1,
      attritionRate: 6.3,
      upcomingRetirements: 1,
      netChange: -2,
    },
  },
  {
    id: "greenline-logistics",
    name: "Greenline Logistics",
    sector: "Logistics & Supply Chain",
    headquarters: "Chennai",
    totalEmployees: 20,
    previousHeadcount: 19,
    activeEmployees: 16,
    accent: "brand.rose",
    baselines: {
      appointments: 2,
      resignations: 1,
      terminations: 1,
      retirements: 1,
      attritionRate: 5.3,
      upcomingRetirements: 2,
      netChange: -1,
    },
  },
];

function formatIso(date) {
  return date.toISOString().slice(0, 10);
}

function parseDate(dateString) {
  return new Date(`${dateString}T00:00:00`);
}

function addDays(dateString, days) {
  const date = parseDate(dateString);
  date.setDate(date.getDate() + days);
  return formatIso(date);
}

function addMonths(dateString, months) {
  const date = parseDate(dateString);
  date.setMonth(date.getMonth() + months);
  return formatIso(date);
}

function getDesignation(leadershipFunction, index) {
  const options = designationByFunction[leadershipFunction];
  return options[index % options.length];
}

function getEmployeeId(companyId, prefix, index) {
  return `${companyId.slice(0, 3).toUpperCase()}-${prefix}-${String(index + 1).padStart(3, "0")}`;
}

function buildAppointments(company, companyIndex) {
  return appointmentDates.map((joinDate, index) => {
    const leadershipFunction = functions[(index + companyIndex) % functions.length];
    const employeeName = appointmentNames[(index + companyIndex) % appointmentNames.length];
    const dateOfJoining = addDays(joinDate, companyIndex * 4);
    const roleCategory = roleCategoryByFunction[leadershipFunction];

    return {
      id: `${company.id}-appointment-${index + 1}`,
      employeeId: getEmployeeId(company.id, "APP", index),
      employeeName,
      department: leadershipFunction,
      roleCategory,
      designation: getDesignation(leadershipFunction, index + companyIndex),
      dateOfJoining,
      employmentType: appointmentTypes[index % appointmentTypes.length],
      reportingManager: appointingAuthorities[(index + 2 + companyIndex) % appointingAuthorities.length],
      location: locations[(index + companyIndex) % locations.length],
      status: index > 5 ? "Pending" : "Appointed",
      createdDate: addDays(dateOfJoining, -14 - companyIndex),
      remarks: `${employeeName} was appointed into a ${roleCategory.toLowerCase()} role to strengthen ${leadershipFunction.toLowerCase()} oversight.`,
      lifecycleType: "appointment",
    };
  });
}

function buildResignations(company, companyIndex) {
  return resignationDates.map((eventDate, index) => {
    const leadershipFunction = functions[(index + companyIndex + 1) % functions.length];
    const employeeName = resignationNames[(index + companyIndex) % resignationNames.length];
    const resignationDate = addDays(eventDate, companyIndex * 5);
    const roleCategory = roleCategoryByFunction[leadershipFunction];

    return {
      id: `${company.id}-resignation-${index + 1}`,
      employeeId: getEmployeeId(company.id, "RES", index),
      employeeName,
      department: leadershipFunction,
      roleCategory,
      designation: getDesignation(leadershipFunction, index + 1),
      dateOfJoining: addMonths(resignationDate, -30 - index),
      resignationDate,
      lastWorkingDay: addDays(resignationDate, 45),
      reasonForLeaving: resignationReasons[index % resignationReasons.length],
      exitInterviewStatus: index % 3 === 0 ? "Scheduled" : "Completed",
      noticePeriodStatus: index % 4 === 0 ? "Waived" : "Served",
      location: locations[(index + companyIndex + 1) % locations.length],
      reportingManager: appointingAuthorities[(index + 3 + companyIndex) % appointingAuthorities.length],
      status: "Resigned",
      remarks: `${employeeName} completed leadership transition and succession planning with the board sponsor.`,
      lifecycleType: "resignation",
    };
  });
}

function buildTerminations(company, companyIndex) {
  return terminationDates.map((eventDate, index) => {
    const leadershipFunction = functions[(index + companyIndex + 2) % functions.length];
    const employeeName = terminationNames[(index + companyIndex) % terminationNames.length];
    const terminationDate = addDays(eventDate, companyIndex * 3);
    const roleCategory = roleCategoryByFunction[leadershipFunction];

    return {
      id: `${company.id}-termination-${index + 1}`,
      employeeId: getEmployeeId(company.id, "TER", index),
      employeeName,
      department: leadershipFunction,
      roleCategory,
      designation: getDesignation(leadershipFunction, index + 2),
      dateOfJoining: addMonths(terminationDate, -36 - index),
      terminationDate,
      terminationReason: terminationReasons[index % terminationReasons.length],
      approvedBy: appointingAuthorities[(index + 1 + companyIndex) % appointingAuthorities.length],
      finalSettlementStatus: index % 3 === 0 ? "Pending" : "Completed",
      location: locations[(index + companyIndex + 2) % locations.length],
      status: "Terminated",
      remarks: "Board-approved separation documentation and governance records are complete for review.",
      lifecycleType: "termination",
    };
  });
}

function buildRetirements(company, companyIndex) {
  return retirementDates.map((eventDate, index) => {
    const leadershipFunction = functions[(index + companyIndex + 3) % functions.length];
    const employeeName = retirementNames[(index + companyIndex) % retirementNames.length];
    const retirementDate = addDays(eventDate, companyIndex * 6);
    const ageAtRetirement = 59 + (index % 4);
    const roleCategory = roleCategoryByFunction[leadershipFunction];

    return {
      id: `${company.id}-retirement-${index + 1}`,
      employeeId: getEmployeeId(company.id, "RET", index),
      employeeName,
      department: leadershipFunction,
      roleCategory,
      designation: getDesignation(leadershipFunction, index + 3),
      dateOfJoining: addMonths(retirementDate, -260 - index * 4),
      retirementDate,
      ageAtRetirement,
      totalTenure: `${21 + index}y ${((index + companyIndex) % 11) + 1}m`,
      retirementType: index % 4 === 0 ? "Planned Executive Retirement" : "Superannuation",
      benefitsStatus: index % 2 === 0 ? "Processed" : "In Progress",
      knowledgeTransferStatus: index % 3 === 0 ? "Planned" : "Completed",
      replacementRequired: index % 2 === 0 ? "Yes" : "No",
      location: locations[(index + companyIndex + 3) % locations.length],
      reportingManager: appointingAuthorities[(index + companyIndex) % appointingAuthorities.length],
      status: "Retired",
      remarks: "Retirement closure includes succession, board note circulation, and benefit settlement tracking.",
      lifecycleType: "retirement",
    };
  });
}

function buildUpcomingRetirements(company, companyIndex) {
  const dates = ["2026-05-19", "2026-06-28", "2026-08-14", "2026-11-07"];

  return dates.map((date, index) => {
    const leadershipFunction = functions[(index + companyIndex + 4) % functions.length];
    const employeeName = `${["Suresh", "Farah", "Bhaskar", "Renu"][index]} ${
      ["Kapoor", "D'Souza", "Prakash", "Mukherjee"][companyIndex % 4]
    }`;

    return {
      id: `${company.id}-upcoming-retirement-${index + 1}`,
      employeeId: getEmployeeId(company.id, "UPR", index),
      employeeName,
      department: leadershipFunction,
      roleCategory: roleCategoryByFunction[leadershipFunction],
      designation: getDesignation(leadershipFunction, index),
      retirementDate: addDays(date, companyIndex * 9),
      location: locations[(index + companyIndex + 1) % locations.length],
    };
  });
}

function buildCompanyData(company, companyIndex) {
  return {
    ...company,
    appointments: buildAppointments(company, companyIndex),
    resignations: buildResignations(company, companyIndex),
    terminations: buildTerminations(company, companyIndex),
    retirements: buildRetirements(company, companyIndex),
    upcomingRetirements: buildUpcomingRetirements(company, companyIndex),
  };
}

export const companies = companyCatalog;

export const companyData = companyCatalog.reduce((accumulator, company, index) => {
  accumulator[company.id] = buildCompanyData(company, index);
  return accumulator;
}, {});
