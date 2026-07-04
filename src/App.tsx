import { Deck } from "./deck/deck";
import { slides } from "./slides";

export default function App() {
  return <Deck slides={slides} />;
}
