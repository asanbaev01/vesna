import React from 'react';
import './con6.css';
import fr from '../../assets/gladiolus 1.jpg'
import fr1 from '../../assets/Group (10).png'
import fr2 from '../../assets/truck 1.png'
import fr3 from '../../assets/Group (11).png'

function Con6() {
  return (
    <div className="con6">
      <h2 className="con6-title">НАШИ ПОСТАВЩИКИ</h2>
      <div className="con6-line"></div>

      <div className="con6-grid">

        <div className="item big yellow">
          <img className='gla' src={fr} alt="" />
          <span>ГЛАДИОЛУС</span>
        </div>

        <div className="item big floral">
          <span>EUROPEAN FLOWERS</span>
        </div>

        <div className="item big pink"></div>

        <div className="item wide sakura">
          <span className="sakura-text">SAKURA</span>
        </div>

        <div className="item wide roses">
          <span className="roses-text">
            РОЗЫ <br /> ИЗ <br /> ЭКВАДОРА
          </span>
        </div>

        <div className="item normal first">
          <img className='gro' src={fr1} alt="" />
          <span>ПЕРВЫЙ ЦВЕТОЧНЫЙ</span>
        </div>

        <div className="item normal flowers">
          <span>ЦВЕТЫ МИРА</span>
        </div>

        <div className="item normal logistic">
          <img className='tru' src={fr2} alt="" />
          <span>START LOGISTIC</span>
        </div>

        <div className="item normal photo">
          <img className='gro2' src={fr3} alt="" />
          <span>ФОТОСТУДИЯ №1</span>
        </div>

      </div>
    </div>
  );
}

export default Con6;
