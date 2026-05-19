"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image: "/assets/shop-reception.png",
    alt: "中国高端宠物洗护店接待与等候区",
    label: "01 接待与等候区",
    title: "温润木色与玉绿色调的迎宾空间",
    copy: "明亮接待台、护理产品陈列和舒适等候座位，适合到店咨询与护理前沟通。",
    dotLabel: "查看接待与等候区",
  },
  {
    image: "/assets/shop-wash-area.png",
    alt: "中国高端宠物洗护店专业洗护护理区",
    label: "02 专业洗护区",
    title: "独立洁净的宠物沐浴护理空间",
    copy: "分隔洗护工位、专业浴缸和整齐用品收纳，保持卫生、安静和高效护理节奏。",
    dotLabel: "查看专业洗护区",
  },
  {
    image: "/assets/shop-styling-lounge.png",
    alt: "中国高端宠物洗护店美容造型与休息区",
    label: "03 造型与休息区",
    title: "美容造型后也能轻松休息",
    copy: "造型台、烘干设备和休息区自然衔接，减少宠物等待压力，交付状态更从容。",
    dotLabel: "查看造型与休息区",
  },
];

export default function EnvironmentCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="environment-carousel" aria-label="店内环境轮播图">
      <div
        className="environment-track"
        style={{ transform: `translateX(-${activeIndex * 33.3333}%)` }}
      >
        {slides.map((slide) => (
          <article className="environment-slide" key={slide.label}>
            <img src={slide.image} alt={slide.alt} />
            <div className="environment-caption">
              <span>{slide.label}</span>
              <h3>{slide.title}</h3>
              <p>{slide.copy}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="carousel-controls" aria-label="环境轮播控制">
        {slides.map((slide, index) => (
          <button
            className={`carousel-dot${activeIndex === index ? " is-active" : ""}`}
            type="button"
            aria-label={slide.dotLabel}
            aria-current={activeIndex === index ? "true" : undefined}
            key={slide.dotLabel}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
