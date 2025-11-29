import React from 'react'
import './con4.css'
import asd from '../../assets/asd1.jpg'
import asdd from '../../assets/asd2.jpg'
import asddd from '../../assets/asd3.jpg'
import asdddd from '../../assets/asd4.jpg'
import asddddd from '../../assets/asd5.jpg'
export default function Con4() {
  return (
    <div className="con4">


      <div className="con4-left">
        <img
          className="con4-main-img" src={asd} alt="flowers"/>
      </div>


      <div className="con4-right">
        <h2 className="con4-title">КОМПОЗИЦИИ И<br />ШЛЯПНЫЕ КОРОБКИ</h2>

        <p className="con4-text">
          Композиции могут собираться в любой таре: корзина, шляпная коробка, вазон
          или декоративная шаша. Их нет необходимости ставить в вазу как букет,
          потому что цветы питаются при помощи специальной флористической губки
          под названием оазис.<br /><br />
          Композиция очень удобные для подарка, или оформления мероприятия.
        </p>

        <button className="con4-btn">ЗАКАЗАТЬ</button>


        <div className="con4-gallery">
          <img src={asdd} alt="" />
          <img src={asddd} alt="" />
          <img src={asdddd} alt="" />
          <img src={asddddd} alt="" />
        </div>
      </div>

    </div>
  )
}
