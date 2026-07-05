export interface Product {
  id: number;
  title: string;
  desc: string;
  price: number;
  model: string;
  image: string;
  pdf: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface EggnerCombination {
  id: number;
  title: string;
  subtitle: string;
  color1: string;
  label1: string;
  color2: string;
  label2: string;
  tag: string;
}