import { storageAvailable } from "./localStorage";
const defaultCharacters = {
  Kirito: { id: "3308287186740211", link: null },
  Asuna: { id: "7289925832954985", link: null },
  Sinon: { id: "3462578705178107", link: null },
  Yui: { id: "5301577520203154", link: null },
  Yuuki: { id: "4324592966139953", link: null },
  Eugeo: { id: "3403899783693049", link: null },
  Alice: { id: "6034287195505258", link: null },
  Klein: { id: "3874214725414549", link: null },
  Quinella: { id: "5031103529549680", link: null },
  Suguha: { id: "2323007774412567", link: null },
};

export const characters = (function () {
  if (storageAvailable("localStorage")) {
    if (localStorage.getItem("characters") !== null) {
      const chars = JSON.parse(localStorage.getItem("characters"));
      return { ...chars };
    } else {
      return { ...defaultCharacters };
    }
  } else {
    return { ...defaultCharacters };
  }
})();
