
      import React from 'react'
      
      
  import Select from '../components/CustomSelect'
  
  
      
      type TPermissionsFormProp = {
        errors: any;
        isSubmitting: boolean;
        touched: any;
        getFieldProps: Function;
        setFieldValue:Function
        values:any
      }
      
      
      const PermissionsForm=({ errors,isSubmitting, touched, getFieldProps, setFieldValue,
        values}: TPermissionsFormProp)=> {
        return (
          <div>
                      
        
      <div>
      
  <Select 
  options={[
    { value: "option1", label: "Option1" },
    { value: "option2", label: "Option2" },
    { value: "option3", label: "Option3" },
  ]}
  onChange={(value:any)=>setFieldValue("Status",value)}
  value={values.Status}
  label={"Status"} />
  
    </div>   
  
      
          </div>
        )
      }
      
      export default PermissionsForm 
      