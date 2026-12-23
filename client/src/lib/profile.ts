import { Github, Linkedin, Award, Mail } from "lucide-react";

export const PROFILE = {
  name: "Mubashir Rasool",
  email: "mubasher1319@gmail.com",
};

export const socialLinks = [
  { icon: Github, label: "GitHub", url: "https://github.com/mubasher136" },
  { icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/mubashir-rasool-b39971324/" },
  { icon: Award, label: "Kaggle", url: "https://www.kaggle.com/mubasher1321" },
  { icon: Mail, label: "Email", url: `mailto:${PROFILE.email}` },
];