
      import React from 'react'
      
      
  import InputField from '../components/Input'
  
  
      
      type TWishFormProp = {
        errors: any;
        isSubmitting: boolean;
        touched: any;
        getFieldProps: Function;
        setFieldValue:Function
        values:any
      }
      
      
      const WishForm=({ errors,isSubmitting, touched, getFieldProps, setFieldValue,
        values}: TWishFormProp)=> {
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
  
      <div>
      
  <InputField {...getFieldProps("id")}   
  placeholder="Enter id"
  error={errors.id}
  onChange={(value:string)=>setFieldValue("id",value)}
  value={values.id}
  />
  
    </div>   
  
      <div>
      
  <InputField {...getFieldProps("email")}   
  placeholder="Enter email"
  error={errors.email}
  onChange={(value:string)=>setFieldValue("email",value)}
  value={values.email}
  />
  
    </div>   
  
      
          </div>
        )
      }
      
      export default WishForm 
      