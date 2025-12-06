
import { useEffect } from 'react';
import {TConfig } from '../../types/Forms';
import InputField from '../Input';
import Select from '../CustomSelect'



const FormView = ({fields,handleGet,handleEdit,handleAdd,handleChange,url}: TConfig) => {

   useEffect(()=>{
     handleGet && handleGet(url)
   },[])

   const renderInputField = (field: any) => {
     switch(field.field_type) {
       case 'text':
         return <InputField placeholder={`enter ${field.field_name}`} onChange={() => console.log("wwe")} value={field.field_value} type="text" />
       case 'number':
         return <InputField placeholder={`enter ${field.field_name}`} onChange={() => console.log("wwe")} value={field.field_value} type="number" />
       case 'date':
         return <InputField placeholder={`enter ${field.field_name}`} onChange={() => console.log("wwe")} value={field.field_value} type="date" />
       case 'select':
         return (
           <Select value={field.field_value} onChange={() => console.log("wwe")} options={field.options} getOptionValue={field.value} label={field.field} />
        
         )
       default:
         return null;
     }
   }

    return (
        <div className='card p-4'>
      {fields.map((field:any)=> <div key={field.field_name} className='card-body py-4 px-2'>
          {renderInputField(field)}
        </div >            )}      
     
        </div>
    )
}

export default FormView
