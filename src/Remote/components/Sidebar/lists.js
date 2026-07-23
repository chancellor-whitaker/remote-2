/**
 * Static sidebar navigation data retained for local use and development.
 *
 * The live {@link Sidebar} currently loads the equivalent structure from the
 * EKU JSON endpoint. Each group has a heading and ordered link items.
 *
 * @type {Array<{heading: string, items: Array<{label: string, href: string}>}>}
 */
export const lists = [
  {
    items: [
      { href: "https://irserver2.eku.edu/reports/datapage/", label: "Data Page" },
      { href: "https://ir.eku.edu/university-survey-results", label: "University Survey Results" },
      { href: "https://www.irserver2.eku.edu/reports/qualtrics/", label: "Qualtrics Survey Software" },
      { href: "https://www.irserver2.eku.edu/reports/eku-course-evaluations/", label: "Course Evaluations" },
      { href: "https://form.asana.com/?k=V3l3wViQWRhfjob8Y5iAbQ&d=978674317228910", label: "Data Request Form" },
      {
        href: "https://www.eku.edu/highlights/presidential-initiatives-and-strategic-planning/",
        label: "Strategic Plan",
      },
      { href: "https://www.irserver2.eku.edu/reports/eku-program-review/", label: "Program Review" },
      { href: "https://gened.eku.edu/general-education-assessment", label: "General Education Assessment" },
    ],
    heading: "Institutional Effectiveness & Research",
  },
  {
    items: [
      {
        href: "https://reports.ky.gov/t/CPE/views/KentuckyPostsecondaryEducationInteractiveDataDashboard/Navigation?%3AshowAppBanner=false&%3Adisplay_count=n&%3AshowVizHome=n&%3Aorigin=viz_share_link&%3AisGuestRedirectFromVizportal=y&%3Aembed=y",
        label: "Interactive Data Center",
      },
      { href: "https://cpe.ky.gov/ourwork/strategicagenda.html", label: "Strategic Agenda" },
      { href: "https://kystats.ky.gov/Latest/PSFR", label: "Feedback Report" },
      { href: "https://kystats.ky.gov/Reports/Tableau/2023_MSPSR", label: "Employment Outcomes" },
    ],
    heading: "Ky. Council on Postsecondary Education",
  },
];
