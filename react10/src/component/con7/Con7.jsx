import React from 'react'
import './con7.css'
import jr from '../../assets/Group 7.svg'
import jr1 from '../../assets/Group 6.svg'
import jr2 from '../../assets/Group 7 (1).svg'
import jr3 from '../../assets/Group 8.svg'

function Con7() {
  return (
    <div className='con7'>
<div className="lin"></div>
      <div className="con7-top">
        <p>Свадебная флористика</p>
        <p>Букеты на любые мероприятия</p>
        <p>Букеты невесты</p>
        <p>Композиции</p>
        <p>Оформление мероприятий</p>
      </div>

      <div className="con7-icons">
    <img src={jr} alt="" />
    <img src={jr1} alt="" />
    <img src={jr2} alt="" />
    <img src={jr3} alt="" />

      </div>

    </div>
  )
}

export default Con7
