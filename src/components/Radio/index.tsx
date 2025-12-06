import React from 'react'
import { TRadioButtonProps } from '../../types/Radio'


const RadioButton = ({className,onChange, label, ...props}:TRadioButtonProps) => {
    return (

        <label className='form-check form-check-custom form-check-solid' onChange={onChange} >
            <input {...props} type='radio' className='form-check-input me-2' onChange={onChange} />{label}
        </label>
        
    )
}

export default RadioButton