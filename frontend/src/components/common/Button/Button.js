import React from 'react';
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

const { useRef, useEffect} = React

const MagneticButton = ({ 
  children,
  className,
  speed = 1,
  tollerance = 0.8,
  scale = 1.2,
  debug = false,
  ...props
}) => {
  const $root = useRef()
  const $item = useRef()
  const $hover = useRef()
  const rootBound = useRef()
  const itemBound = useRef()
  const diffBound = useRef({ x: 0, y: 0 })
  const splitTextTl = gsap.timeline({ 
    paused: true,
    onComplete: function() {
      splitTextTl.seek(0).pause();
      splitTextTl.tweenTo( splitTextTl.nextLabel() );
    }
  })
  
  useEffect(() => {
     let splitText = new SplitText($item.current, {type:"words,chars"})
     let chars = splitText.chars;
    
     splitTextTl
       .addLabel("start", "<")
       .set(chars, {opacity: 0, y: 10, transformOrigin:"0% 50% -50"})
       .to(chars, {duration: 0.3, opacity:1, y: 0, transformOrigin:"0% 50% -50", ease:"back", stagger: 0.015}, "+=0")
       .addLabel("visible", ">")
       .to(chars, {duration: 0.3, opacity:0, y: -10, transformOrigin:"0% 50% -50", ease:"back", stagger: 0.015}, "+=0")
       .addLabel("invisible", ">")
     ;
    
    splitTextTl.tweenFromTo('start', 'visible');
  });
  
  const handleMouseEnter = () => {
    splitTextTl.tweenTo(splitTextTl.nextLabel());
    
    gsap.killTweensOf($root.current)
    gsap.set($hover.current, {
      scale: scale,
      background: debug ? 'rgba(0, 125, 255, .4)' : 'transparent',
    })
    
    rootBound.current = $root.current.getBoundingClientRect()
    itemBound.current = $item.current.getBoundingClientRect()
    diffBound.current.x = (rootBound.current.width * scale - rootBound.current.width) / 2
    diffBound.current.y = (rootBound.current.height * scale - rootBound.current.height) / 2
  }
    
  const handleMouseLeave = () => {
    gsap.killTweensOf($root.current)
    gsap.to($root.current, {
      x: 0,
      y: 0,
      ease: 'elastic.out(1.1, .4)',
      duration: 1.2
    })
    gsap.set($hover.current, {
      scale: 1
    })
  }
  
  const handleMouseMove = (e) => {
    const x = e.clientX || e.touches[0].clientX
    const y = e.clientY || e.touches[0].clientY
    
    const maxX = (rootBound.current.width - itemBound.current.width) / 2 * tollerance
    const maxY = (rootBound.current.height - itemBound.current.height) / 2 * tollerance
    
    const newX = gsap.utils.mapRange(
      0,
      rootBound.current.width * scale,
      -maxX,
      maxX,
      x - rootBound.current.x + diffBound.current.x
    )
    
    const newY = gsap.utils.mapRange(
      0,
      rootBound.current.height * scale,
      -maxY,
      maxY,
      y - rootBound.current.y + diffBound.current.y
    )
    
    gsap.killTweensOf($root.current)
    gsap.to($root.current, {
      x: newX,
      y: newY,
      ease: 'power3.out',
      duration: speed
    })
  }
  
    return (
    <button 
    ref={$root}
    className={`magnetic-button ${className}`}
    onMouseEnter={handleMouseEnter}
    onMouseMove={handleMouseMove}
    onTouchMove={handleMouseMove}
    onTouchStart={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    onTouchEnd={handleMouseLeave}
    {...props}
    >
    <span
        ref={$item}
        className="magnetic-button--item"
    >
        {children}
    </span>
    <span
        ref={$hover}
        className="magnetic-button--hover"
    />
    </button>
    )
}

export default MagneticButton;