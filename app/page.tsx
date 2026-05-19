import EnvironmentCarousel from "@/components/EnvironmentCarousel";

export default function Home() {
  return (
    <div className="page">
        <nav className="nav">
          <div className="nav-inner">
            <a className="brand" href="#top" aria-label="泡泡爪宠物洗护首页">
              <span className="brand-mark">爪</span>
              <span>泡泡爪宠物洗护</span>
            </a>
            <div className="nav-links" aria-label="页面导航">
              <a href="#services">服务</a>
              <a href="#environment">环境</a>
              <a href="#process">流程</a>
              <a href="#pricing">套餐</a>
              <a href="#reviews">口碑</a>
              <a href="#location">位置</a>
            </div>
            <a className="nav-cta" href="#booking">立即预约</a>
          </div>
        </nav>
    
        <header className="hero" id="top">
          <div className="hero-media" aria-hidden="true">
            <img src="/assets/pet-grooming-hero.png" alt="" />
          </div>
          <div className="hero-content">
            <div className="hero-copy">
              <div className="eyebrow">专业洗护 · 温柔护理 · 透明报价</div>
              <h1>让毛孩子干净、舒服、好看地回家</h1>
              <p>从基础洗澡到造型修剪，泡泡爪为猫猫狗狗提供低应激洗护、皮毛护理、耳眼清洁和接送预约服务。</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#booking">预约到店</a>
                <a className="btn btn-secondary" href="#pricing">查看套餐</a>
              </div>
              <div className="hero-stats" aria-label="门店数据">
                <div className="stat">
                  <strong>4.9</strong>
                  <span>顾客评分</span>
                </div>
                <div className="stat">
                  <strong>30+</strong>
                  <span>护理项目</span>
                </div>
                <div className="stat">
                  <strong>8年</strong>
                  <span>洗护经验</span>
                </div>
              </div>
            </div>
          </div>
        </header>
    
        <section className="services" id="services">
          <div className="section-inner">
            <div className="section-title">
              <h2>按宠物状态定制护理</h2>
              <p>先观察皮肤、毛量和情绪，再选择合适的洗护方案，减少等待和过度刺激。</p>
            </div>
            <div className="service-grid">
              <article className="service-card">
                <div className="service-icon">浴</div>
                <h3>基础洁净洗护</h3>
                <p>温和清洁、吹干梳理、足底护理，适合日常维护和换季清洁。</p>
              </article>
              <article className="service-card">
                <div className="service-icon">剪</div>
                <h3>精致造型修剪</h3>
                <p>根据品种、脸型和生活习惯设计造型，清爽不夸张。</p>
              </article>
              <article className="service-card">
                <div className="service-icon">护</div>
                <h3>皮毛深层养护</h3>
                <p>针对干燥、打结、浮毛和异味，提供柔顺、蓬松与除废毛护理。</p>
              </article>
              <article className="service-card">
                <div className="service-icon">猫</div>
                <h3>猫咪低应激洗护</h3>
                <p>独立安静时段，轻柔固定与分段护理，让敏感猫咪也能安心完成。</p>
              </article>
            </div>
          </div>
        </section>
    
        <section className="environment" id="environment">
          <div className="section-inner">
            <div className="section-title">
              <h2>高端舒适的店内环境</h2>
              <p>三大功能区域分区清晰，接待、洗护、造型各自独立，让宠物和主人都更安心。</p>
            </div>
            <EnvironmentCarousel />
          </div>
        </section>
    
        <section className="process" id="process">
          <div className="section-inner">
            <div className="section-title">
              <h2>四步完成一次安心洗护</h2>
              <p>每一步都可向主人同步说明，价格和加项会在护理前确认。</p>
            </div>
            <div className="steps">
              <div className="step">
                <span className="step-num">1</span>
                <h3>预约评估</h3>
                <p>记录品种、体重、性格、皮肤状态和特殊需求。</p>
              </div>
              <div className="step">
                <span className="step-num">2</span>
                <h3>温和清洁</h3>
                <p>选用对应洗护产品，控制水温和吹风强度。</p>
              </div>
              <div className="step">
                <span className="step-num">3</span>
                <h3>细节护理</h3>
                <p>处理耳眼、指甲、脚底毛、毛结和局部造型。</p>
              </div>
              <div className="step">
                <span className="step-num">4</span>
                <h3>交付反馈</h3>
                <p>说明护理结果、皮肤发现和下一次洗护建议。</p>
              </div>
            </div>
          </div>
        </section>
    
        <section className="pricing" id="pricing">
          <div className="section-inner">
            <div className="section-title">
              <h2>清楚好选的洗护套餐</h2>
              <p>价格会按宠物体型、毛量、打结程度微调，到店前可先预估。</p>
            </div>
            <div className="price-grid">
              <article className="price-card">
                <span className="tag">日常推荐</span>
                <h3>清爽基础洗</h3>
                <div className="price">¥88 <small>起</small></div>
                <ul className="feature-list">
                  <li>基础沐浴与吹干</li>
                  <li>耳眼清洁</li>
                  <li>足底毛与指甲护理</li>
                  <li>全身梳毛</li>
                </ul>
              </article>
              <article className="price-card featured">
                <span className="tag">人气套餐</span>
                <h3>蓬松精致洗护</h3>
                <div className="price">¥168 <small>起</small></div>
                <ul className="feature-list">
                  <li>基础洗护全套</li>
                  <li>皮毛柔顺护理</li>
                  <li>局部造型修整</li>
                  <li>护理照片反馈</li>
                </ul>
              </article>
              <article className="price-card">
                <span className="tag">造型升级</span>
                <h3>全身造型美容</h3>
                <div className="price">¥268 <small>起</small></div>
                <ul className="feature-list">
                  <li>定制造型沟通</li>
                  <li>全身修剪</li>
                  <li>精修脸型与四肢</li>
                  <li>7日造型维护建议</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
    
        <section className="reviews" id="reviews">
          <div className="section-inner">
            <div className="section-title">
              <h2>主人们的真实反馈</h2>
              <p>好的洗护不只看照片，也看宠物回家后的状态。</p>
            </div>
            <div className="review-grid">
              <article className="review-card">
                <div className="stars">★★★★★</div>
                <p>我家小狗以前很怕吹风，这次全程状态很稳，回家毛也很蓬松，香味不会刺鼻。</p>
                <div className="reviewer"><span className="avatar">豆</span>豆包主人</div>
              </article>
              <article className="review-card">
                <div className="stars">★★★★★</div>
                <p>猫咪洗护前会先评估情绪，没有硬来。护理完还提醒我耳朵和毛结情况，很细心。</p>
                <div className="reviewer"><span className="avatar">咪</span>咪咪主人</div>
              </article>
              <article className="review-card">
                <div className="stars">★★★★★</div>
                <p>价格提前讲清楚，造型修得自然耐看。预约制不用排很久，体验舒服。</p>
                <div className="reviewer"><span className="avatar">球</span>球球主人</div>
              </article>
            </div>
          </div>
        </section>
    
        <section className="location" id="location">
          <div className="section-inner">
            <div className="section-title">
              <h2>门店位置</h2>
              <p>参考你提供的街区地图绘制成清新的宠物店风格示意图，到店前可以直接复制地址导航。</p>
            </div>
            <div className="location-layout">
              <div className="location-info">
                <span className="tag">上海 · 宜川路街道</span>
                <h3>泡泡爪宠物洗护</h3>
                <p>门店位于上海市宜川路街道陕西北路1820号，适合提前预约洗护、造型和皮毛护理。</p>
                <div className="address-card">上海市宜川路街道陕西北路1820号</div>
                <ul className="location-list">
                  <li>建议到店前先在线预约，减少宠物等待时间。</li>
                  <li>如需接送或特殊护理，可在预约时备注。</li>
                  <li>营业时间：10:00-20:00</li>
                  <li>地图为风格化示意图，实际导航请以门店地址为准。</li>
                </ul>
              </div>
              <div className="map-card" aria-label="泡泡爪宠物洗护位置示意图">
                <img src="/assets/shop-location-map.png" alt="可爱清新的宠物店风格地图，标示上海市宜川路街道陕西北路1820号附近位置" />
                <div className="map-marker">
                  <strong>泡泡爪宠物洗护</strong>
                  <span>上海市宜川路街道陕西北路1820号</span>
                </div>
              </div>
            </div>
          </div>
        </section>
    
        <section className="booking" id="booking">
          <div className="section-inner">
            <div className="booking-panel">
              <div>
                <h2>预约一次更轻松的洗护体验</h2>
                <p>留下信息后，门店会根据宠物体型、毛发和时间段为你确认护理方案。</p>
              </div>
              <form className="booking-form">
                <input type="text" placeholder="主人姓名" aria-label="主人姓名" />
                <input type="tel" placeholder="联系电话" aria-label="联系电话" />
                <select aria-label="宠物类型">
                  <option>狗狗洗护</option>
                  <option>猫咪洗护</option>
                  <option>造型美容</option>
                  <option>皮毛养护</option>
                </select>
                <select aria-label="期望时间">
                  <option>今天</option>
                  <option>明天</option>
                  <option>本周末</option>
                  <option>电话沟通</option>
                </select>
                <select aria-label="期望到店时间">
                  <option>期望到店时间</option>
                  <option>10:00-12:00</option>
                  <option>12:00-14:00</option>
                  <option>14:00-16:00</option>
                  <option>16:00-18:00</option>
                  <option>18:00-20:00</option>
                </select>
                <button className="wide" type="button">提交预约</button>
              </form>
            </div>
          </div>
        </section>
    
        <footer>
          <div className="footer-inner">
            <span>© 2026 泡泡爪宠物洗护</span>
            <span>营业时间 10:00-20:00 · 地址：上海市宜川路街道陕西北路1820号</span>
          </div>
        </footer>
      </div>
  );
}
