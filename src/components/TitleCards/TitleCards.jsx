import React, {useEffect, useRef} from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'


const TitleCards = ({title, category}) => {
    const cardsRef = useRef();
  const scrollTarget = useRef(0);
  const animationFrame = useRef(null);

    useEffect(() => {
      const cards = cardsRef.current;

      const animateScroll = () => {
        const distance = scrollTarget.current - cards.scrollLeft;

        if (Math.abs(distance) < 0.5) {
          cards.scrollLeft = scrollTarget.current;
          animationFrame.current = null;
          return;
        }

        cards.scrollLeft += distance * 0.18;
        animationFrame.current = requestAnimationFrame(animateScroll);
      };

      const handleWheel = (event) => {
        if (event.deltaY === 0) return;

        event.preventDefault();

        const maxScrollLeft = cards.scrollWidth - cards.clientWidth;
        if (scrollTarget.current === 0 && cards.scrollLeft > 0) {
          scrollTarget.current = cards.scrollLeft;
        }

        const scrollingRight = event.deltaY > 0;
        const canScroll = scrollingRight
          ? scrollTarget.current < maxScrollLeft
          : scrollTarget.current > 0;

        if (!canScroll) return;

        scrollTarget.current = Math.max(
          0,
          Math.min(maxScrollLeft, scrollTarget.current + event.deltaY)
        );

        if (!animationFrame.current) {
          animationFrame.current = requestAnimationFrame(animateScroll);
        }
      };

      cards.addEventListener('wheel', handleWheel, {passive: false});

      return () => {
        cards.removeEventListener('wheel', handleWheel);
        if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
      };
    }, []);

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {cards_data.map((card, index) => {
            return <div className="card" key={index}>
                <img src={card.image} alt="" />
            </div>
        })}
      </div>
    </div>
  )
}

export default TitleCards
