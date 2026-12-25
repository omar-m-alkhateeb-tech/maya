export type Product = {
  slug: string;
  title: string;
  category: 'men' | 'women';
  color: string;
  description: string;
  price: number;
  position: number;
};
export type Item = { slug: string; size: string; quantity: number };
export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
export function money(price: number) {
  return (
    (price / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ₪'
  );
}
export function photo(slug: string) {
  return '/collection/' + slug + '.webp';
}
export const labels = { women: 'نساء', men: 'رجال' };
