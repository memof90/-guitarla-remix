export interface Guitars {
    guitar: GuitarProps
}
  
export interface GuitarProps {
  [x: string]: any;
  id: number;
  attributes: AtributtesProps;
}

export interface AtributtesProps {
  createdAt: string;
  description: string;
  image: ImageProps;
  name: string;
  price: number;
  url: string;
}

export interface ImageProps {
  id: number;
  data: DataProps
}

export interface DataProps {
    attributes: AtributtesImageProps
}

export interface AtributtesImageProps {
    url: string;
    name: string;
    formats: FormatsProps
}

export interface FormatsProps {
    medium: MediumProps
    small: SmallProps
    thumbnail: ThumbnailProps
}

export interface MediumProps {
    url: string;
    name: string;
}

export interface SmallProps {
    url: string;
    name: string;
}

export interface ThumbnailProps {
    url: string;
    name: string;
}

export interface AddShopingCar {
    addShopingCar: (selectGuitar: SelectGuitar) => void;
    shopingCar: SelectGuitar[];
    updateQuanityShoppingCar: (guitar: SelectGuitar) => void;
    removeGuitarToShoppingCar: (id: number) => void
}

export interface SelectGuitar {
    id: any;
    image?: string;
    name?: string;
    price?: number;
    quanity: number;
}