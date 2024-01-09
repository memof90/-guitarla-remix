import type { FormatsProps } from "./guitar.interface";

export interface CoursesProps {
  id?: number;
  attributes: AttributesCoursesProps;
}

export interface AttributesCoursesProps {
  content: string;
  createdAt: string;
  image: CoursesImageDataProps;
  updatedAt: string;
  tittle: string;
}

export interface CoursesImageDataProps {
  data: CoursesImageProps;
}

export interface CoursesImageProps {
  id: number;
  attributes: CoursesImageAttributesProps;
}

export interface CoursesImageAttributesProps {
  name: string;
  formats: FormatsProps;
  url: string;
}
