import React from 'react';
import { Facebook } from 'react-feather';
import { ComonIcons } from '../../contents/commonIcons';
const ActionButton = ({
  buttonClass,
  buttonIcon,
  buttonName,
  buttonValue,
  onClick,
  buttonDisabled
}) => {
  // btn btn-table-sort
  return (
    <button type='button' className={buttonClass} onClick={onClick} 
      disabled={buttonName === 'facebook'?true:false}
      disabled={buttonDisabled} >
      {' '}
      <div className='main-block'>
        <span className='block-1'>{buttonIcon}</span>
        <span className='block-2'> {buttonName}</span>
      </div>
      <span className='absolute-counter'>{buttonValue || 0}</span>
    </button>
    //   <button type='button' class='btn btn-table-sort plus'>
    //     {' '}
    //     <div className='main-block'>
    //       <span className='block-1'>{ComonIcons.Plus}</span>{' '}
    //       <span className='block-2'>Added</span>
    //     </div>
    //     <span className='absolute-counter'>445</span>
    //   </button>
    //   <button type='button' class='btn  btn-table-sort minus active'>
    //     {' '}
    //     <div className='main-block'>
    //       <span className='block-1'>{ComonIcons.Minus}</span>{' '}
    //       <span className='block-2'>Excluded</span>
    //     </div>
    //     <span className='absolute-counter'>445</span>
    //   </button>
    //   <button type='button' class='btn  btn-table-sort arrow'>
    //     {' '}
    //     <div className='main-block'>
    //       <span className='block-1'>{ComonIcons.RightArrow}</span>{' '}
    //       <span className='block-2'>Follow up</span>
    //     </div>
    //     <span className='absolute-counter'>445</span>
    //   </button>
    //   <button type='button' class='btn  btn-table-sort dstar'>
    //     {' '}
    //     <div className='main-block'>
    //       <span className='block-1'>{ComonIcons.Dstar}</span>
    //       <span className='block-2'> Brand</span>
    //     </div>
    //     <span className='absolute-counter'>445</span>
    //   </button>
    //   <button type='button' class='btn  btn-table-sort star'>
    //     {' '}
    //     <div className='main-block'>
    //       <span className='block-1'>{ComonIcons.Star}</span>{' '}
    //       <span className='block-2'>Competition</span>
    //     </div>
    //     <span className='absolute-counter'>445</span>
    //   </button>
  );
};
export default ActionButton;
