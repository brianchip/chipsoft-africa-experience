import { AirVent, CalendarClock, GraduationCap, House, type LucideIcon } from "lucide-react";

export type IndustryId = "aircon" | "appointments" | "property" | "education";
export type Situation = "routine" | "exception";

export type Scenario = {
  label: string;
  messages: { from: "customer" | "assistant"; text: string }[];
  lead: { title: string; details: [string, string][] };
  handoff: string;
};

export type Industry = {
  id: IndustryId;
  label: string;
  business: string;
  blurb: string;
  icon: LucideIcon;
  scenarios: Record<Situation, Scenario>;
};

/** Eight scripted conversations. All names, businesses and details are fictional. */
export const INDUSTRIES: Industry[] = [
  {
    id: "aircon",
    label: "Air conditioning",
    business: "CoolBreeze Air (fictional)",
    blurb: "Installation requests and quote questions for trades and installers.",
    icon: AirVent,
    scenarios: {
      routine: {
        label: "Request installation",
        messages: [
          {
            from: "customer",
            text: "Hi, I need an aircon installed in a bedroom in Borrowdale. The room is about 4 × 4 m.",
          },
          {
            from: "assistant",
            text: "Thanks! I can pass that to our installations team. When would you like the work done, and is the room upstairs or on the ground floor?",
          },
          { from: "customer", text: "Next week if possible. It's upstairs." },
          {
            from: "assistant",
            text: "Noted. A technician will review your request and contact you about a site visit and options. I can't confirm a price or date myself.",
          },
        ],
        lead: {
          title: "Installation enquiry",
          details: [
            ["Area", "Borrowdale"],
            ["Room", "Bedroom, about 4 × 4 m, upstairs"],
            ["Timing", "Next week"],
            ["Next step", "Technician to arrange a site visit"],
          ],
        },
        handoff:
          "A technician calls the customer to arrange a site visit and recommends a suitable unit.",
      },
      exception: {
        label: "Final quote requested",
        messages: [
          {
            from: "customer",
            text: "Can you give me the final price for a unit in my living room in Highlands? I want to pay today.",
          },
          {
            from: "assistant",
            text: "I can't confirm a final price. The right unit depends on the room and the installation. May I take a few details so a staff member can prepare your quote?",
          },
          { from: "customer", text: "It's a large open-plan living room. I need the quote today." },
          {
            from: "assistant",
            text: "Understood. I've marked this as needing staff input today. A team member will confirm suitability and price with you directly.",
          },
        ],
        lead: {
          title: "Quote review required",
          details: [
            ["Area", "Highlands"],
            ["Room", "Open-plan living room"],
            ["Request", "Final price, same day"],
            ["Staff must confirm", "Unit suitability and price"],
          ],
        },
        handoff:
          "A sales lead reviews the room details, confirms a suitable unit and sends the written quote.",
      },
    },
  },
  {
    id: "appointments",
    label: "Appointments",
    business: "Studio Nyasha (fictional)",
    blurb: "Booking requests and changes for salons, clinics and service desks.",
    icon: CalendarClock,
    scenarios: {
      routine: {
        label: "Request a haircut",
        messages: [
          { from: "customer", text: "Hi, can I get a haircut on Saturday around 10 am?" },
          {
            from: "assistant",
            text: "I can take that request. Is it a cut only, and do you have a preferred stylist?",
          },
          { from: "customer", text: "Cut only. Any stylist is fine." },
          {
            from: "assistant",
            text: "Thanks. Reception will check the calendar and confirm your time. Your slot isn't booked until they confirm.",
          },
        ],
        lead: {
          title: "Appointment request",
          details: [
            ["Service", "Haircut"],
            ["Preferred time", "Saturday, about 10 am"],
            ["Stylist", "No preference"],
            ["Next step", "Reception checks the calendar"],
          ],
        },
        handoff:
          "Reception checks Saturday's calendar and messages the customer to confirm or offer the nearest time.",
      },
      exception: {
        label: "Change an appointment",
        messages: [
          { from: "customer", text: "I need to move my appointment to Friday afternoon." },
          {
            from: "assistant",
            text: "I can pass that on. I'm not able to change the calendar myself. What name is the booking under?",
          },
          { from: "customer", text: "It's under Rudo, for a haircut." },
          {
            from: "assistant",
            text: "Thank you, Rudo. I've flagged a rescheduling request for reception. Your current appointment stays as it is until they confirm the change.",
          },
        ],
        lead: {
          title: "Rescheduling request",
          details: [
            ["Booking name", "Rudo"],
            ["Requested", "Friday afternoon"],
            ["Calendar", "Not changed automatically"],
            ["Staff must confirm", "Friday availability"],
          ],
        },
        handoff:
          "Reception agrees a Friday afternoon time with the customer, then updates the calendar by hand.",
      },
    },
  },
  {
    id: "property",
    label: "Real estate",
    business: "Jacaranda Lettings (fictional)",
    blurb: "Rental enquiries and negotiation requests for agents and landlords.",
    icon: House,
    scenarios: {
      routine: {
        label: "Rental enquiry",
        messages: [
          {
            from: "customer",
            text: "I'm looking to rent a 3-bedroom house in Highlands. My budget is about US$1,000 a month.",
          },
          {
            from: "assistant",
            text: "Thanks. When would you like to move in, and is there anything the property must have?",
          },
          { from: "customer", text: "From next month. Secure parking is a must." },
          {
            from: "assistant",
            text: "Got it. An agent will review your request and share suitable listings. I can't confirm availability myself.",
          },
        ],
        lead: {
          title: "Property enquiry",
          details: [
            ["Area", "Highlands"],
            ["Type", "3-bedroom rental"],
            ["Budget", "About US$1,000 a month"],
            ["Must have", "Secure parking, from next month"],
          ],
        },
        handoff:
          "An agent shortlists matching listings and contacts the customer to arrange viewings.",
      },
      exception: {
        label: "Lower deposit request",
        messages: [
          {
            from: "customer",
            text: "I like the 2-bedroom in Avondale, but can I pay a lower deposit?",
          },
          {
            from: "assistant",
            text: "I can't agree changes to a deposit or lease terms. I can pass your request to the agent for that property. What did you have in mind?",
          },
          { from: "customer", text: "Half now and the rest after two months." },
          {
            from: "assistant",
            text: "Thanks. I've recorded this for the agent to review. They will confirm what is possible. Nothing is agreed yet.",
          },
        ],
        lead: {
          title: "Negotiation review",
          details: [
            ["Property", "Avondale 2-bedroom rental"],
            ["Request", "Lower deposit, split over two months"],
            ["Status", "Nothing agreed"],
            ["Staff must confirm", "Terms with the landlord"],
          ],
        },
        handoff:
          "The agent discusses the request with the landlord and replies to the customer with confirmed terms.",
      },
    },
  },
  {
    id: "education",
    label: "Education",
    business: "Msasa Junior School (fictional)",
    blurb: "Admissions questions for schools, colleges and training centres.",
    icon: GraduationCap,
    scenarios: {
      routine: {
        label: "Grade 1 enquiry",
        messages: [
          { from: "customer", text: "Do you have space for Grade 1 next term?" },
          {
            from: "assistant",
            text: "Thanks for asking. I can record an admissions enquiry. How old is your child, and are they at a pre-school now?",
          },
          { from: "customer", text: "She's six and at an ECD centre nearby." },
          {
            from: "assistant",
            text: "Thank you. Admissions staff will check place availability and contact you with next steps. I can't confirm a place.",
          },
        ],
        lead: {
          title: "Admissions enquiry",
          details: [
            ["Grade", "Grade 1"],
            ["Start", "Next term"],
            ["Child", "Age six, currently at ECD"],
            ["Next step", "Admissions checks place availability"],
          ],
        },
        handoff:
          "Admissions checks Grade 1 places and phones the parent with the application steps.",
      },
      exception: {
        label: "Place and fees",
        messages: [
          {
            from: "customer",
            text: "Can you confirm a Grade 2 place and tell me the fees so I can pay?",
          },
          {
            from: "assistant",
            text: "I'm not able to confirm a place or fees. Admissions staff do that directly. May I note your details so they can come back to you?",
          },
          { from: "customer", text: "Yes please. We'd like to start as soon as possible." },
          {
            from: "assistant",
            text: "Noted. I've marked this for admissions review. No enrolment or fee has been confirmed.",
          },
        ],
        lead: {
          title: "Admissions review required",
          details: [
            ["Grade", "Grade 2"],
            ["Request", "Confirm place and fees"],
            ["Timing", "As soon as possible"],
            ["Staff must confirm", "Place, fees and enrolment"],
          ],
        },
        handoff:
          "The admissions officer confirms availability and shares the official fee schedule with the parent.",
      },
    },
  },
];

export const SOLUTIONS = [
  {
    id: "enquiries",
    challenge: "Too many enquiries",
    offer: "AI Sales Agent",
    start:
      "Approved answers to routine questions and lead qualification, with a record for staff to review.",
    measure: "Actionable enquiries and human follow-up.",
  },
  {
    id: "bookings",
    challenge: "Missed bookings",
    offer: "AI Receptionist",
    start:
      "Collects appointment preferences and routine FAQs. Staff confirm availability, urgent and sensitive issues.",
    measure: "Completed requests and missed enquiries.",
  },
  {
    id: "admin",
    challenge: "Repetitive admin",
    offer: "Workflow Automation",
    start: "One approved, repeatable work step connected with explicit approvals.",
    measure: "Time per task, completion and exceptions.",
  },
] as const;

export const JOURNEY = [
  {
    name: "Discover",
    detail: "Choose the task, the staff owner, the baseline and the problem to solve.",
    output: "A focused brief.",
  },
  {
    name: "Demonstrate",
    detail: "Try a synthetic version of the workflow and agree its boundaries.",
    output: "An example to review.",
  },
  {
    name: "Pilot",
    detail: "Agree scope, rules, data handling, the review owner and the measures.",
    output: "A scoped trial proposal.",
  },
  {
    name: "Measure",
    detail: "Compare the baseline with what actually happened.",
    output: "A decision to improve, expand or stop.",
  },
] as const;

export const AI_FAQS = [
  {
    q: "Can this work on WhatsApp?",
    a: "WhatsApp is usually where routine enquiries arrive, so it is the first channel we look at. What is possible depends on your number, your WhatsApp Business setup and the answers you approve. We check that in the assessment. The examples on this page are scripted and not connected to WhatsApp.",
  },
  {
    q: "Do our staff stay in control?",
    a: "Yes. The assistant gives approved routine answers and prepares a record. Prices, bookings, exceptions and sensitive issues go to a named member of staff.",
  },
  {
    q: "How much does it cost?",
    a: "We don't publish price tiers. After the assessment we quote scope, pricing, delivery, data handling and ongoing support separately, in writing.",
  },
  {
    q: "What do you need from us?",
    a: "One workflow to focus on, a staff owner, a few typical enquiries with personal details removed, and a rough idea of volume.",
  },
] as const;
