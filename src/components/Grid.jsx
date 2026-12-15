import { useEffect, useState } from "react";
import Card from "./card";

export default function Grid({
  chars,
  setKey,
  setCurrent,
  current,
  highest,
  setHighest,
}) {
  const [renderArr, setRenderArr] = useState(() => {
    const newArr = [];
    for (const [key, value] of Object.entries(chars)) {
      newArr.push(
        <Card
          link={value.link}
          name={key}
          key={value.id}
          parentKey={key}
          setParentKey={(value) => {
            setKey(value);
          }}
        />,
      );
    }
    newArr.sort(() => Math.random() - 0.5);
    return newArr;
  });
  useEffect(() => {
    const allCard = document.querySelectorAll(".card");
    function count() {
      setCurrent(current + 1);
    }
    allCard.forEach((card) => {
      card.addEventListener("click", count);
    });
    return () => {
      allCard.forEach((card) => {
        card.removeEventListener("click", count);
      });
    };
  }, [current, setCurrent]);
  useEffect(() => {
    if (current > highest) {
      setHighest(current - 1);
    }
    setCurrent(0);
  }, [setCurrent, setHighest]);
  useEffect(() => {
    if (window.screen.width > 500) {
      const allCard = document.querySelectorAll(".card");
      allCard.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          // Get the card's size and position relative to the viewport
          const cardRect = card.getBoundingClientRect();

          // Calculate the position of the mouse relative to the card's top-left corner
          const x = e.clientX - cardRect.left; // X coordinate within the card
          const y = e.clientY - cardRect.top; // Y coordinate within the card

          // Find the center of the card
          const centerX = cardRect.width / 2;
          const centerY = cardRect.height / 2;

          // Calculate the rotation angles based on mouse position
          // Multiply by 15 for a stronger tilt effect
          const rotateX = ((y - centerY) / centerY) * 15; // Tilt on the X-axis (up and down)
          const rotateY = ((centerX - x) / centerX) * 15; // Tilt on the Y-axis (left and right)

          // Apply the calculated rotation to the card
          card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        // Add an event listener for when the mouse leaves the card area
        card.addEventListener("mouseleave", () => {
          // Reset the card's rotation when the mouse leaves
          card.style.transform = "rotateX(0) rotateY(0)";
        });
      });
    }
  }, []);
  useEffect(() => {
    const allCard = document.querySelectorAll(".card");
    function randomSort() {
      const copyRender = [...renderArr];
      copyRender.sort(() => Math.random() - 0.5);
      setRenderArr(copyRender);
    }
    allCard.forEach((card) => {
      card.addEventListener("click", randomSort);
    });
    return () => {
      allCard.forEach((card) => {
        card.removeEventListener("click", randomSort);
      });
    };
  }, [renderArr]);

  return <section className="grid">{renderArr}</section>;
}
