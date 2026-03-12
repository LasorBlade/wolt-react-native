export interface category {
  id: string;
  name: string;
  placeCount: number;
  image: any;
  backgroundcolor: string;
}

export const categories: category[] = [
  {
    id: "cat_street_food",
    name: "street Food",
    placeCount: 2,
    image: require("@/assets/images/dummy/categories/street_food.png"),
    backgroundcolor: "#E8DCD9",
  },
  {
    id: "cat_burger",
    name: "Burger",
    placeCount: 26,
    image: require("@/assets/images/dummy/categories/burger.png"),
    backgroundcolor: "#F5EFCF",
  },
  {
    id: "cat_american",
    name: "American",
    placeCount: 17,
    image: require("@/assets/images/dummy/categories/american.png"),
    backgroundcolor: "#F5EFCF",
  },
  {
    id: "cat_chicken",
    name: "Chicken",
    placeCount: 10,
    image: require("@/assets/images/dummy/categories/chicken.png"),
    backgroundcolor: "#F4D7C7",
  },
  {
    id: "cat_pizza",
    name: "Pizza",
    placeCount: 42,
    image: require("@/assets/images/dummy/categories/pizza.png"),
    backgroundcolor: "#E5E5E5",
  },
  {
    id: "cat_bbq",
    name: "BBQ",
    placeCount: 8,
    image: require("@/assets/images/dummy/categories/bbq.png"),
    backgroundcolor: "#E5E5E5",
  },
];
