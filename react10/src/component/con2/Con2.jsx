import React from "react";
import "./con2.css";
import hh1 from '../../assets/01.jpg'
import hh2 from '../../assets/02.jpg'
import hh3 from '../../assets/03.jpg'
import hh4 from '../../assets/04.jpg'
import hh5 from '../../assets/05.jpg'
import hh6 from '../../assets/06.jpg'
import hh7 from '../../assets/07.jpg'

function Con2() {
  return (
    <div className="catalog">
           <div className="bg-title">КАТАЛОГ УСЛУГ</div>
      <h2 className="catalog-title">КАТАЛОГ УСЛУГ</h2>
      <div className="catalog-line"></div>

      <div className="catalog-grid">

       
        <div className="card">
          <img src={hh1}alt="" className="card-img" />
          <span className="card-num">01</span>
          <p className="card-title">БУКЕТ НЕВЕСТЫ И СВАДЕБНОЕ ОФОРМЛЕНИЕ</p>
          <a className="card-link">СМОТРЕТЬ РАБОТЫ</a>
        </div>

        
        <div className="card big">
          <img src={hh2} alt="" className="card-img" />
          <span className="card-num">02</span>
          <p className="card-title">БУКЕТЫ НА ТОРЖЕСТВА</p>
          <a className="card-link">СМОТРЕТЬ РАБОТЫ</a>
        </div>


        <div className="card">
          <img src={hh3} alt="" className="card-img" />
          <span className="card-num">03</span>
          <p className="card-title">КОМПОЗИЦИИ</p>
          <a className="card-link">СМОТРЕТЬ РАБОТЫ</a>
        </div>

        <div className="card">
          <img src={hh4} alt="" className="card-img" />
          <span className="card-num">04</span>
          <p className="card-title">ОФОРМЛЕНИЕ МЕРОПРИЯТИЙ</p>
          <a className="card-link">СМОТРЕТЬ РАБОТЫ</a>
        </div>


        <div className="card">
          <img src={hh5} alt="" className="card-img" />
          <span className="card-num">05</span>
          <p className="card-title">ДОСТАВКА ЦВЕТОВ</p>
          <a className="card-link">СМОТРЕТЬ РАБОТЫ</a>
        </div>


        <div className="card">
          <img src={hh6} alt="" className="card-img" />
          <span className="card-num">06</span>
          <p className="card-title">ФОТОСЕССИИ В НАШЕЙ ОРАНЖЕРЕЕ</p>
          <a className="card-link">СМОТРЕТЬ РАБОТЫ</a>
        </div>


        <div className="card tall">
          <img src={hh7} alt="" className="card-img" />
          <span className="card-num">07</span>
          <p className="card-title">КУРСЫ ПО ФЛОРИСТИКЕ</p>
          <a className="card-link">СМОТРЕТЬ РАБОТЫ</a>
        </div>

      </div>
    </div>
  );
}

export default Con2;
