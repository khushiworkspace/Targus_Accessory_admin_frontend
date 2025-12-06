import * as Yup from 'yup'



export const unitSchema = Yup.object().shape({
    name: Yup.string()
      .min(1, 'Minimum 2 characters.')
      .max(50, 'Maximum 50 characters.')
      .required('Name is required.')
  })