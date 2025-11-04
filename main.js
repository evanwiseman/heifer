import { moo } from "./moo.js";
import {say} from "cowsay";

const name = "Evan";
console.log(say({text: moo(name)}));
