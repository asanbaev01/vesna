import React from 'react'
import './con5.css'
import nn2 from '../../assets/Vector.png'
import nn3 from '../../assets/Vector2.png'
import kk from '../../assets/kkr.png'
export default function Con5() {
  return (
    <div className="con5">

      <h2 className="con5-title">ПОДАРОЧНЫЕ КАРТЫ</h2>
      <div className="con5-line"></div>

      <div className="con5-cards">


        <div className="con5-card">

          <div className="gift-card">
            <img src={nn2} className="corner corner-tl" />
            <img src={nn3} className="corner corner-br" />

            <div className="gift-number">328572915</div>

            <div className="gift-center">
              <div className="line"></div>
              <img src={kk} className="lotus" />
              <div className="line"></div>
            </div>

            <div className="gift-title">ВЕСНА ВСЕГДА</div>
            <div className="gift-price">3 000</div>
          </div>

          <div className="con5-ornament"></div>
          <p className="con5-text">
            Порадуйте своих близких<br />
            подарочной картой на 3 000 рублей
          </p>

          <button className="con5-btn">ПОЛУЧИТЬ</button>
        </div>



        <div className="con5-card">

          <div className="gift-card big-card">
            <img src={nn2} className="corner corner-tl" />
            <img src={nn3} className="corner corner-br" />

            <div className="gift-number">368236061</div>

            <div className="gift-center">
              <div className="line"></div>
              <img src={kk} className="lotus" />
              <div className="line"></div>
            </div>

            <div className="gift-title big-text">ВЕСНА ВСЕГДА</div>
            <div className="gift-price">10 000</div>
          </div>

          <div className="con5-ornament"></div>
          <p className="con5-text">
            Порадуйте своих близких<br />
            подарочной картой на 10 000 рублей
          </p>

          <button className="con5-btn">ПОЛУЧИТЬ</button>
        </div>



        <div className="con5-card">

          <div className="gift-card">
            <img src={nn2} className="corner corner-tl" />
            <img src={nn3} className="corner corner-br" />

            <div className="gift-number">374678982</div>

            <div className="gift-center">
              <div className="line"></div>
              <img src={kk} className="lotus" />
              <div className="line"></div>
            </div>

            <div className="gift-title">ВЕСНА ВСЕГДА</div>
            <div className="gift-price">6 000</div>
          </div>

          <div className="con5-ornament"></div>
          <p className="con5-text">
            Порадуйте своих близких<br />
            подарочной картой на 6 000 рублей
          </p>

          <button className="con5-btn">ПОЛУЧИТЬ</button>
        </div>

      </div>
    </div>
  )
}
