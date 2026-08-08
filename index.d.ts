export type PrimaryAttribute =
  | "strength"
  | "agility"
  | "intelligence"
  | "charisma";

export interface Hero {
  id: number;
  name: string;
  primary_attribute: PrimaryAttribute;
  image: string;
}

declare const heroes: Hero[];
export default heroes;
export { heroes };
