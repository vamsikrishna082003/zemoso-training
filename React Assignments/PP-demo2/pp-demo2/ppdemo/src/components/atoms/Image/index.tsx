import React from 'react'

interface IconProps{
    alt:string;
    src:string;
}

const ImageField:React.FC<IconProps> = ({alt,src,...props}) => {
  return <img src={src} alt={alt} {...props} />
}

export default ImageField;