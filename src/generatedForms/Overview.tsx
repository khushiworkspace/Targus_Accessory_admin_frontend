
      import React from 'react'
      
      
  import InputField from '../components/Input'
  
  
      
      type TOverviewFormProp = {
        errors: any;
        isSubmitting: boolean;
        touched: any;
        getFieldProps: Function;
        setFieldValue:Function
        values:any
      }
      
      
      const OverviewForm=({ errors,isSubmitting, touched, getFieldProps, setFieldValue,
        values}: TOverviewFormProp)=> {
        return (
          <div>
                      
        
      <div>
      
  <InputField {...getFieldProps("name")}   
  placeholder="Enter name"
  error={errors.name}
  onChange={(value:string)=>setFieldValue("name",value)}
  value={values.name}
  />
  
    </div>   
  
      
          </div>
        )
      }
      
      export default OverviewForm 
      