import type { FormatsProps } from "./guitar.interface";

export interface BlogsProps {
    data: [BlogsDataProps]
}

export interface BlogsDataProps {
    blog: BlogsContentProps
}

export interface BlogsContentProps {
    [x: string]: any;
    id: number;
    attributes: BlogsAttributesProps;
}

export interface BlogsAttributesProps {
    tittle: string;
    image: BlogsImageDataProps;
    url: string;
    publishedAt: string;
    description: string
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
