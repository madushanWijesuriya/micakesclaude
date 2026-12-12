/** Real customer reviews from the owner only (T09). Empty = the reviews section stays hidden. */
export interface Review {
  name: string;
  text: string;
}

export const reviews: Review[] = [];
