import { IconType } from "react-icons";

export interface project {
  id: number;
  title: string;
  techstack: string[];
  description: string;
  gitlink?: string;
  image: string;
  liveLink?: string;
  detailsLink?: string;
  altImage: string;
  npmPackage?: string;
  vsCodeExtension?: string;
  award?: { label: string; href: string };
}

export interface company {
  techs?: { icon: IconType; label: string }[];
  img_bg?: string;
  name: string;
  position: string;
  time: string;
  points: string[];
  link: string;
  imageLink: string;
  altImage: string;
}

export interface blog {
  slug: string;
  title: string;
  content: string;
  time: string;
  link: string;
  image?: string;
}

export interface review {
  id: string;
  name: string;
  content: string;
}

export interface technology {
  name: string;
  link?: string;
  color: string;
  Icon: IconType;
}
