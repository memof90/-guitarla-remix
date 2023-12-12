import type { FormatsProps } from "./guitar.interface";

export interface BlogsProps {
    data: [BlogsDataProps]
}

export interface BlogsDataProps {
    blog: BlogsContentProps
}

export interface BlogsContentProps {
    id: number;
    attributes: BlogsAttributesProps;
}

export interface BlogsAttributesProps {
    tittle: string;
    content: string;
    image: BlogsImageDataProps;
    url: string;
    publishedAt: string;
}

export interface BlogsImageDataProps {
 data: BlogsImageProps
}

export interface BlogsImageProps {
    id: number;
    attributes: BlogsImageAttributesProps;
}

export interface BlogsImageAttributesProps {
    name: string;
    formats: FormatsProps
    url: string;
}
