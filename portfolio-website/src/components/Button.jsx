import React from 'react';
import '../../styles/Button.css';

const Button = ({ children, onClick, primary, secondary }) => {
  const classNames = ['button'];
  if (primary) classNames.push('button-primary');
  if (secondary) classNames.push('button-secondary');

  return (
    <button className={classNames.join(' ')} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;

