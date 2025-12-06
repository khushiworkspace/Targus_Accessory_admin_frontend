
 import * as Yup from 'yup'

export const AttributeSchema = Yup.object().shape({
      
      
  name: Yup.string()
    .required('name is required.')
  

      
  
  
});
      