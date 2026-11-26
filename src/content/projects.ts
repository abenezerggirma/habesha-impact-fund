import { Project } from "@/types";

export const projectsContent: Project[] = [
  {
    id: "proj-classroom-construction-ethiopia",
    slug: "classroom-construction-in-ethiopia",
    title: "Classroom Construction in Ethiopia",
    shortDescription:
      "Constructing safe, weather-resilient classroom facilities and furnishing essential learning spaces for underserved students in Ethiopia.",
    description:
      "This educational infrastructure initiative addresses overcrowded and structurally inadequate learning spaces in underserved Ethiopian communities. The program focuses on constructing durable classrooms, providing student desks and chalkboards, and establishing safe facilities to support primary and secondary learners.",
    category: "Education",
    location: "Ethiopia",
    goal: 30000,
    verifiedAmountRaised: null,
    status: "Fundraising",
    publicationStatus: "published",
    isFeatured: true,
    coverImage: {
      src: "/images/projects/classroom-construction.svg",
      alt: "Architectural elevation of a bright, durable community school classroom in Ethiopia with desks and natural light",
      caption:
        "Architectural elevation and structural layout for the Classroom Construction initiative.",
      width: 1200,
      height: 800,
    },
    galleryImages: [
      {
        src: "/images/projects/classroom-construction.svg",
        alt: "Architectural elevation showing classroom layout and natural ventilation",
        caption: "Weather-resilient masonry and ventilated roof structure.",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/projects/education-supplies.svg",
        alt: "Classroom desks, chalkboard, and learning materials for students",
        caption: "Essential classroom furnishings and instructional fixtures.",
        width: 1200,
        height: 800,
      },
    ],
    problemStatement:
      "In many rural and peri-urban areas of Ethiopia, students attend school in overcrowded or deteriorating structures that lack adequate seating, weather protection, and basic learning materials. These physical barriers disrupt instruction during seasonal rains and limit educational continuity.",
    proposedSolution:
      "Partner with local educational authorities and vetted construction teams to build and equip structurally sound classrooms with durable seating, writing surfaces, and natural lighting—designed for long-term maintenance by the local school community.",
    beneficiaries:
      "Primary and secondary school students and educators in underserved Ethiopian communities requiring safe, permanent instructional facilities.",
    projectGoals: [
      "Complete site engineering assessment and local educational partnership agreements.",
      "Construct weather-resilient classroom space built to local structural and safety standards.",
      "Equip classrooms with student desks, benches, instructor stations, and chalkboards.",
      "Publish milestone engineering reviews, cost breakdowns, and post-construction verification updates.",
    ],
    transparencyNotes:
      "Funds allocated to this initiative are managed through milestone-based disbursements tied directly to site preparation, structural construction, classroom furnishing, and quality inspection.",
    implementationPartner: "Local Educational & Construction Stewards",
    fundAllocation: [
      {
        category: "Structural Construction & Materials",
        percentage: 65,
        description:
          "Foundation, masonry, roofing, doors, windows, and skilled local construction labor.",
      },
      {
        category: "Classroom Furnishings & Equipment",
        percentage: 20,
        description:
          "Student desks, seating benches, chalkboards, and instructional fixtures.",
      },
      {
        category: "Site Assessment, Permits & Engineering Oversight",
        percentage: 10,
        description:
          "Site evaluation, local compliance, and milestone quality inspections.",
      },
      {
        category: "Project Documentation & Reporting",
        percentage: 5,
        description:
          "Financial accounting, progress documentation, and donor impact reporting.",
      },
    ],
    donationLink: process.env.NEXT_PUBLIC_DONATION_CLASSROOM_URL || "",
    updates: [
      {
        id: "upd-classroom-01",
        projectId: "proj-classroom-construction-ethiopia",
        date: "2026-11-01",
        title: "Initiative Scope & Budget Framework Established",
        content:
          "Habesha Impact Fund has established the $30,000 budget framework and architectural specifications for our flagship Classroom Construction initiative in Ethiopia, prioritizing durable local masonry, natural lighting, and full classroom furnishing.",
      },
    ],
  },
  {
    id: "proj-supporting-children-in-need",
    slug: "supporting-children-in-need",
    title: "Supporting Children in Need",
    shortDescription:
      "Providing essential educational supplies, school readiness kits, and basic well-being resources for vulnerable children in Ethiopia.",
    description:
      "This program supports vulnerable and underserved children by removing everyday barriers to school attendance and healthy development. The initiative delivers comprehensive student learning kits, uniform and clothing assistance, and community-based child support resources through local school and community partners.",
    category: "Children and Youth",
    location: "Ethiopia",
    goal: 10000,
    verifiedAmountRaised: null,
    status: "Fundraising",
    publicationStatus: "published",
    isFeatured: true,
    coverImage: {
      src: "/images/projects/supporting-children.svg",
      alt: "Editorial illustration representing educational supplies, books, and care packages for children",
      caption:
        "Program overview: Student learning kits and essential child support resources.",
      width: 1200,
      height: 800,
    },
    galleryImages: [
      {
        src: "/images/projects/supporting-children.svg",
        alt: "School books, notebooks, and essential child support kits",
        caption: "Student learning kits and foundational educational materials.",
        width: 1200,
        height: 800,
      },
    ],
    problemStatement:
      "Children from economically vulnerable households often face compounding obstacles—including lack of notebooks, uniforms, writing supplies, and basic daily necessities—that prevent consistent school participation and hinder overall well-being.",
    proposedSolution:
      "Coordinate with accountable local community organizations and school administrators to distribute essential student learning kits, school readiness supplies, and targeted child assistance packages directly where need is greatest.",
    beneficiaries:
      "Underserved school-aged children and youth facing economic hardship in Ethiopian partner communities.",
    projectGoals: [
      "Coordinate distribution protocols with local school administrators and child-welfare partners.",
      "Procure essential school supplies—including notebooks, stationery, backpacks, and foundational learning materials—locally to support community vendors.",
      "Provide targeted basic needs and uniform support to help vulnerable students remain enrolled in school.",
      "Document distribution records and publish post-delivery reports for supporters.",
    ],
    transparencyNotes:
      "Program funds are dedicated directly to procuring and distributing educational kits and essential child support supplies with documented inventory handoffs.",
    implementationPartner: "Community School & Youth Welfare Partners",
    fundAllocation: [
      {
        category: "School Kits & Educational Supplies",
        percentage: 55,
        description:
          "Notebooks, stationery, backpacks, school uniforms, and reading materials.",
      },
      {
        category: "Child Well-Being & Basic Assistance",
        percentage: 30,
        description:
          "Essential hygiene items and community-coordinated nutritional support.",
      },
      {
        category: "Local Distribution & Partner Coordination",
        percentage: 10,
        description:
          "Local transport, safe storage, and partner distribution logistics.",
      },
      {
        category: "Verification & Impact Reporting",
        percentage: 5,
        description:
          "Inventory verification and transparent donor reporting.",
      },
    ],
    donationLink: process.env.NEXT_PUBLIC_DONATION_CHILDREN_URL || "",
    updates: [
      {
        id: "upd-children-01",
        projectId: "proj-supporting-children-in-need",
        date: "2026-11-01",
        title: "Program Blueprint & Allocation Structure Finalized",
        content:
          "The $10,000 program allocation structure for Supporting Children in Need has been established, focusing 85% of program funds directly on student learning kits, uniforms, and essential child well-being supplies.",
      },
    ],
  },
];
