export type HospitalTieUp = {
  name: string;
  visible: boolean;
  permissionConfirmed: false;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  visible: boolean;
  showName: boolean;
  consentToPublish: false;
};

export const hospitalTieUps: HospitalTieUp[] = [
  {
    name: "Sparsh Group of Hospitals, Bangalore",
    visible: true,
    permissionConfirmed: false,
  },
  {
    name: "Narayana Hridayalaya, Bangalore",
    visible: true,
    permissionConfirmed: false,
  },
  {
    name: "GM Hospital, Bangalore",
    visible: true,
    permissionConfirmed: false,
  },
  {
    name: "Subhash Hospital, Bidadi, Ramanagara",
    visible: true,
    permissionConfirmed: false,
  },
  {
    name: "Fortis Hospital",
    visible: true,
    permissionConfirmed: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Sri Vinod Kumar",
    role: "EHS",
    quote:
      "My experience with Sunshine Medical Care has been really good. The overall service, professionalism are impressive. The team is supportive and helpful. I appreciate the efforts put into maintaining compliance and customer satisfaction. Keep up the great work!",
    visible: true,
    showName: true,
    consentToPublish: false,
  },
  {
    name: "Smt Lakshmi Selvam",
    role: "HR Manager",
    quote:
      "The professionalism of Sunshine Medical Care has been excellent. I appreciate their task accomplishment, quality of service, and involvement at the time of medical emergency. Wishing the entire team continued success and growth. Highly recommended!",
    visible: true,
    showName: true,
    consentToPublish: false,
  },
  {
    name: "Sri Munesh",
    role: "MD",
    quote:
      "I am satisfied with the service provided to our different departments. This makes Sunshine Medical Care a convenient company to explore for healthcare sourcing.",
    visible: true,
    showName: true,
    consentToPublish: false,
  },
  {
    name: "Sridhar",
    role: "HRA",
    quote:
      "Sunshine Medical Care fulfilled our customized range of health care staff on time. We appreciate them for the challenge they received and competed in time frame.",
    visible: true,
    showName: true,
    consentToPublish: false,
  },
];

export function getVisibleHospitalTieUps(showHospitalTieUps: boolean): HospitalTieUp[] {
  return showHospitalTieUps
    ? hospitalTieUps.filter((item) => item.visible)
    : [];
}

export function getVisibleTestimonials(showTestimonials: boolean): Testimonial[] {
  return showTestimonials
    ? testimonials.filter((item) => item.visible)
    : [];
}
