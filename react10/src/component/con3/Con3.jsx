import React from 'react'
import './con3.css'
import tre from '../../assets/tree.jpg'

function Con3() {
  return (
    <div className="con3">
      <div className="con3-left">
        <h2 className="con3-title">АКЦИОННЫЕ<br/>ПРЕДЛОЖЕНИЯ</h2>

        <p className="con3-sub">
          При заказе комплексного оформления вы<br/>
          получаете дополнительную скидку 20%
        </p>

        <button className="con3-btn">ЗАКАЗАТЬ ОФОРМЛЕНИЕ</button>
      </div>

      <div className="con3-right">
        <img src={tre} alt="table" className="con3-img"/>
      </div>
    </div>
  )
}

export default Con3
