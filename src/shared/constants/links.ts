import { PROFILE, SOCIAL } from "../../content/site";

export const CONTACT_EMAIL = PROFILE.email;

export const LINKS = {
  LINKEDIN: SOCIAL.linkedin,
  GITHUB: SOCIAL.github,
  EMAIL: `mailto:${PROFILE.email}`,
  PHONE: `tel:${PROFILE.phoneLink}`,
  RESUME: SOCIAL.resume,
  CONTACT_ENDPOINT: `https://formsubmit.co/ajax/${PROFILE.email}`,
};
