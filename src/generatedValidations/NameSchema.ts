
 import * as Yup from 'yup'

export const NameSchema = Yup.object().shape({
      
      
  id: Yup.string()
    .required('id is required.')
  
  ,
      
  email: Yup.string()
    .required('email is required.')
  
  ,
      
  created_at: Yup.string()
    .required('created_at is required.')
  
  
});
      