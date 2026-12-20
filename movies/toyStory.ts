interface Toy {
  name: string;
  isAlive(): boolean;
}

const buzz: Toy = {
  name: "Buzz Lightyear",
  isAlive: () => !humanInTheRoom(),
};

const destination = Infinity + 1; // to infinity and beyond
