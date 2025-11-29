import React from 'react'
import './con1.css'
import s1 from '../../assets/chyz.png'
import s2 from '../../assets/kkr.png'
import iv from '../../assets/ifw.png'
import tg from '../../assets/togo.png'



function Con1() {
  return (
    <div className='header'>
      <div className="sur">
        <div className="sur1">
        <img className='sur5' src={s1} alt="" />
        <img className='sur5' src={s2} alt="" />
         <img className='sur5' src={s1} alt="" />
         <h1 className='vesna'>ВЕСНА ВСЕГДА</h1>
      </div>
      <div className="sur2">
        <ul className='uslu'>
          <li>УСЛУГИ</li>
          <li>АКЦИИ</li>
          <li>КОМПОЗИЦИИ</li>
          <li>ПОДАРОЧНЫЕ КАРТЫ</li>
          <li>НАШИ ПАРТНЁРЫ</li>
        </ul>
      </div>
      <div className="nom">
        <h1 className='nom2'>+7 (916) 392 17 77</h1>
      </div>
      </div>
      <div className="section">
       <h1 className='flo'>флористика <br />с душой</h1>
       <div className="con">
            <button className='sumo'>смотреть работы</button>
       </div>
   
      </div>
      <div className="section2">
         <img className='aad' src={iv} alt="" />
         <h1 className='smot'>смотреть каталог</h1>
      </div>
      <div className="todr">
        <img src={tg} alt="" />
      </div>
      {/* <div className="div2"></div> */}
    </div>

  )
}

export default Con1
