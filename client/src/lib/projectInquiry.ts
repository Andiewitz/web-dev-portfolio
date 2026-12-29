export const INQUIRY_EMAIL = "gracefulandrei@gmail.com";
export const CONTRA_URL = "https://contra.com/andrei_grace_uo5sbzn6/work";
export const LINKEDIN_URL = "https://www.linkedin.com/in/andrei-gamarcha-b02017390/";

export function buildInquiryMailto(details: { project: string; website: string; brief: string }) {
  const body = [
    "Hi Andréi,",
    "",
    "Project: " + details.project.trim(),
    "Website/design link: " + (details.website.trim() || "Not provided"),
    "",
    details.brief.trim(),
    "",
    "Thanks!",
  ].join("\r\n");
  return "mailto:" + INQUIRY_EMAIL + "?subject=" + encodeURIComponent("Website project enquiry") + "&body=" + encodeURIComponent(body);
}
