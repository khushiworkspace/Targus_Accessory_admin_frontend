
 import * as Yup from 'yup'

export const WishSchema = Yup.object().shape({
      
      
  name: Yup.string()
    .required('name is required.')
  
  ,
      
  id: Yup.string()
    .required('id is required.')
  
  ,
      
  email: Yup.string()
    .required('email is required.')
  
  
});
      